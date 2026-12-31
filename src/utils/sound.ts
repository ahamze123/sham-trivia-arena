/**
 * Pure Web Audio API Sound Synthesizer for Seen Jeem
 * Includes UI effects AND 36+ playable recognizable sounds & melodies for "خمّن الصوت"!
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private activeNodes: AudioNode[] = [];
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

  private playSweep(
    fStart: number,
    fEnd: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.15,
    delay = 0
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, fEnd), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
    this.activeNodes.push(osc, gain);
  }

  private playMelody(notes: Array<[number, number, number]>, type: OscillatorType = 'triangle', vol = 0.16) {
    // [freqHz, durationSec, startDelaySec]
    notes.forEach(([f, d, t]) => {
      if (f > 0) this.playTone(f, d, type, vol, t, true);
    });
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

  /* ==================== INTERACTIVE "خمّن الصوت" SYNTHESIZER ==================== */
  playGuessSound(soundKey: string) {
    const ctx = this.getCtx();
    if (!ctx) return;
    this.stopGuessSound();

    switch (soundKey) {
      case 'police_siren':
        for (let i = 0; i < 3; i++) {
          this.playSweep(620, 1280, 0.42, 'sawtooth', 0.11, i * 0.85);
          this.playSweep(1280, 620, 0.42, 'sawtooth', 0.11, i * 0.85 + 0.42);
        }
        break;
      case 'ambulance':
        for (let i = 0; i < 3; i++) {
          this.playTone(770, 0.35, 'square', 0.09, i * 0.72, true);
          this.playTone(960, 0.35, 'square', 0.09, i * 0.72 + 0.36, true);
        }
        break;
      case 'heartbeat':
        for (let i = 0; i < 3; i++) {
          this.playSweep(110, 48, 0.14, 'sine', 0.28, i * 0.85);
          this.playSweep(95, 42, 0.18, 'sine', 0.22, i * 0.85 + 0.18);
        }
        break;
      case 'alarm_clock':
        for (let i = 0; i < 8; i++) {
          this.playTone(1320, 0.1, 'square', 0.1, i * 0.18, true);
          this.playTone(1320, 0.1, 'square', 0.1, i * 0.18 + 0.06, true);
        }
        break;
      case 'doorbell':
        this.playTone(659.25, 0.45, 'sine', 0.2, 0, true);
        this.playTone(523.25, 0.75, 'sine', 0.2, 0.42, true);
        break;
      case 'sonar_ping':
        for (let i = 0; i < 2; i++) {
          this.playTone(1480, 0.85, 'sine', 0.2, i * 1.1, true);
        }
        break;
      case 'referee_whistle':
        for (let i = 0; i < 12; i++) {
          this.playTone(i % 2 === 0 ? 2750 : 2580, 0.07, 'sine', 0.14, i * 0.055, true);
        }
        break;
      case 'phone_ring':
        for (let r = 0; r < 2; r++) {
          for (let i = 0; i < 10; i++) {
            this.playTone(i % 2 === 0 ? 440 : 480, 0.07, 'triangle', 0.13, r * 1.1 + i * 0.065, true);
          }
        }
        break;
      case 'microwave_beep':
        for (let i = 0; i < 4; i++) {
          this.playTone(2150, 0.26, 'sine', 0.13, i * 0.42, true);
        }
        break;
      case 'laser_blaster':
        for (let i = 0; i < 3; i++) {
          this.playSweep(1800, 140, 0.24, 'sawtooth', 0.12, i * 0.35);
        }
        break;
      case 'mario_coin':
        this.playMelody([[987.77, 0.1, 0], [1318.51, 0.48, 0.09]], 'square', 0.13);
        break;
      case 'retro_jump':
        this.playSweep(240, 880, 0.26, 'square', 0.12, 0);
        this.playSweep(280, 960, 0.26, 'square', 0.12, 0.42);
        break;
      case 'retro_gameover':
        this.playMelody(
          [[523.25, 0.2, 0], [493.88, 0.2, 0.22], [466.16, 0.2, 0.44], [440, 0.55, 0.66]],
          'sawtooth',
          0.11
        );
        break;
      case 'morse_sos': {
        // ... --- ...
        const seq: Array<[number, number]> = [
          [0.0, 0.1], [0.18, 0.1], [0.36, 0.1],
          [0.62, 0.32], [1.02, 0.32], [1.42, 0.32],
          [1.88, 0.1], [2.06, 0.1], [2.24, 0.1],
        ];
        seq.forEach(([t, d]) => this.playTone(800, d, 'sine', 0.16, t, true));
        break;
      }
      case 'clock_tick':
        for (let i = 0; i < 6; i++) {
          this.playTone(i % 2 === 0 ? 1100 : 860, 0.04, 'triangle', 0.16, i * 0.35, true);
        }
        break;
      case 'boxing_bell':
        for (let i = 0; i < 3; i++) {
          this.playTone(880, 0.55, 'triangle', 0.18, i * 0.42, true);
          this.playTone(1324, 0.45, 'sine', 0.11, i * 0.42, true);
          this.playTone(1768, 0.35, 'sine', 0.08, i * 0.42, true);
        }
        break;
      case 'train_horn':
        this.playTone(277.18, 1.35, 'sawtooth', 0.08, 0, true);
        this.playTone(329.63, 1.35, 'sawtooth', 0.08, 0, true);
        this.playTone(415.3, 1.35, 'sawtooth', 0.07, 0, true);
        break;
      case 'car_horn':
        this.playTone(392, 0.25, 'sawtooth', 0.09, 0, true);
        this.playTone(493.88, 0.25, 'sawtooth', 0.09, 0, true);
        this.playTone(392, 0.55, 'sawtooth', 0.09, 0.36, true);
        this.playTone(493.88, 0.55, 'sawtooth', 0.09, 0.36, true);
        break;
      case 'ufo_spaceship':
        for (let i = 0; i < 6; i++) {
          this.playSweep(380 + (i % 2) * 320, 700 - (i % 2) * 320, 0.28, 'sine', 0.14, i * 0.26);
        }
        break;
      case 'busy_signal':
        for (let i = 0; i < 4; i++) {
          this.playTone(480, 0.35, 'sine', 0.1, i * 0.65, true);
          this.playTone(620, 0.35, 'sine', 0.1, i * 0.65, true);
        }
        break;
      case 'bird_chirp':
        for (let i = 0; i < 4; i++) {
          this.playSweep(2200, 3400, 0.12, 'sine', 0.12, i * 0.32);
          this.playSweep(3200, 2000, 0.1, 'sine', 0.11, i * 0.32 + 0.12);
        }
        break;
      case 'cat_meow':
        this.playSweep(520, 880, 0.25, 'triangle', 0.18, 0);
        this.playSweep(880, 420, 0.45, 'triangle', 0.18, 0.25);
        break;
      case 'cricket':
        for (let c = 0; c < 3; c++) {
          for (let i = 0; i < 5; i++) {
            this.playTone(4200, 0.04, 'sine', 0.09, c * 0.62 + i * 0.065, true);
          }
        }
        break;
      case 'nokia_tune':
        this.playMelody(
          [
            [659.25, 0.14, 0.0], [587.33, 0.14, 0.15], [369.99, 0.26, 0.3], [415.3, 0.26, 0.58],
            [554.37, 0.14, 0.86], [493.88, 0.14, 1.01], [293.66, 0.26, 1.16], [329.63, 0.26, 1.44],
            [493.88, 0.14, 1.72], [440, 0.14, 1.87], [277.18, 0.26, 2.02], [329.63, 0.26, 2.3],
            [440, 0.5, 2.58],
          ],
          'square',
          0.11
        );
        break;
      case 'beethoven_5':
        this.playMelody(
          [
            [392, 0.16, 0], [392, 0.16, 0.2], [392, 0.16, 0.4], [311.13, 0.72, 0.6],
            [349.23, 0.16, 1.5], [349.23, 0.16, 1.7], [349.23, 0.16, 1.9], [293.66, 0.85, 2.1],
          ],
          'sawtooth',
          0.12
        );
        break;
      case 'jaws_theme':
        this.playMelody(
          [
            [82.41, 0.35, 0], [87.31, 0.22, 0.42],
            [82.41, 0.32, 0.86], [87.31, 0.2, 1.24],
            [82.41, 0.2, 1.62], [87.31, 0.18, 1.84],
            [82.41, 0.18, 2.05], [87.31, 0.18, 2.25],
          ],
          'sawtooth',
          0.18
        );
        break;
      case 'happy_birthday':
        this.playMelody(
          [
            [261.63, 0.22, 0], [261.63, 0.14, 0.25], [293.66, 0.36, 0.42],
            [261.63, 0.36, 0.82], [349.23, 0.36, 1.22], [329.63, 0.65, 1.62],
          ],
          'triangle',
          0.18
        );
        break;
      case 'fur_elise':
        this.playMelody(
          [
            [659.25, 0.18, 0], [622.25, 0.18, 0.2], [659.25, 0.18, 0.4], [622.25, 0.18, 0.6],
            [659.25, 0.18, 0.8], [493.88, 0.18, 1.0], [587.33, 0.18, 1.2], [523.25, 0.18, 1.4],
            [440, 0.5, 1.6],
          ],
          'sine',
          0.18
        );
        break;
      case 'imperial_march':
        this.playMelody(
          [
            [392, 0.34, 0], [392, 0.34, 0.4], [392, 0.34, 0.8],
            [311.13, 0.24, 1.2], [466.16, 0.12, 1.48], [392, 0.36, 1.64],
            [311.13, 0.24, 2.04], [466.16, 0.12, 2.32], [392, 0.65, 2.48],
          ],
          'sawtooth',
          0.11
        );
        break;
      case 'pink_panther':
        this.playMelody(
          [
            [311.13, 0.16, 0], [329.63, 0.36, 0.18],
            [369.99, 0.16, 0.65], [392, 0.36, 0.83],
            [311.13, 0.14, 1.3], [329.63, 0.2, 1.46], [369.99, 0.14, 1.68],
            [392, 0.2, 1.84], [523.25, 0.2, 2.06], [493.88, 0.45, 2.28],
          ],
          'triangle',
          0.17
        );
        break;
      case 'tetris_theme':
        this.playMelody(
          [
            [659.25, 0.28, 0], [493.88, 0.15, 0.3], [523.25, 0.15, 0.46],
            [587.33, 0.28, 0.62], [523.25, 0.15, 0.92], [493.88, 0.15, 1.08],
            [440, 0.28, 1.24], [440, 0.15, 1.54], [523.25, 0.15, 1.7],
            [659.25, 0.28, 1.86], [587.33, 0.15, 2.16], [523.25, 0.15, 2.32],
            [493.88, 0.45, 2.48],
          ],
          'square',
          0.1
        );
        break;
      case 'super_mario_theme':
        this.playMelody(
          [
            [659.25, 0.13, 0], [659.25, 0.13, 0.16], [659.25, 0.13, 0.4],
            [523.25, 0.13, 0.6], [659.25, 0.16, 0.76], [783.99, 0.28, 1.02],
            [392, 0.32, 1.44],
          ],
          'square',
          0.11
        );
        break;
      case 'twinkle_star':
        this.playMelody(
          [
            [261.63, 0.24, 0], [261.63, 0.24, 0.28], [392, 0.24, 0.56], [392, 0.24, 0.84],
            [440, 0.24, 1.12], [440, 0.24, 1.4], [392, 0.52, 1.68],
          ],
          'sine',
          0.18
        );
        break;
      case 'piano_scale':
        this.playMelody(
          [
            [261.63, 0.2, 0], [293.66, 0.2, 0.22], [329.63, 0.2, 0.44], [349.23, 0.2, 0.66],
            [392, 0.2, 0.88], [440, 0.2, 1.1], [493.88, 0.2, 1.32], [523.25, 0.42, 1.54],
          ],
          'triangle',
          0.18
        );
        break;
      case 'oriental_hijaz':
        this.playMelody(
          [
            [293.66, 0.24, 0], [311.13, 0.24, 0.26], [369.99, 0.24, 0.52], [392, 0.24, 0.78],
            [440, 0.24, 1.04], [466.16, 0.24, 1.3], [554.37, 0.24, 1.56], [587.33, 0.48, 1.82],
          ],
          'triangle',
          0.17
        );
        break;
      case 'mission_impossible':
        this.playMelody(
          [
            [392, 0.24, 0], [392, 0.24, 0.34], [466.16, 0.16, 0.68], [523.25, 0.16, 0.88],
            [392, 0.24, 1.1], [392, 0.24, 1.44], [349.23, 0.16, 1.78], [369.99, 0.16, 1.98],
          ],
          'sawtooth',
          0.11
        );
        break;
      case 'harry_potter':
        this.playMelody(
          [
            [493.88, 0.22, 0], [659.25, 0.36, 0.24], [783.99, 0.18, 0.62],
            [739.99, 0.22, 0.82], [659.25, 0.44, 1.06], [987.77, 0.22, 1.52],
            [880, 0.55, 1.76], [739.99, 0.55, 2.34],
          ],
          'sine',
          0.18
        );
        break;
      case 'wedding_march':
        this.playMelody(
          [
            [261.63, 0.34, 0], [349.23, 0.24, 0.36], [349.23, 0.14, 0.64], [349.23, 0.55, 0.82],
            [261.63, 0.34, 1.45], [392, 0.24, 1.81], [329.63, 0.14, 2.09], [349.23, 0.6, 2.27],
          ],
          'triangle',
          0.17
        );
        break;
      default:
        this.playRevealAnswer();
        break;
    }
  }
}

export const soundEngine = new SoundEngine();
