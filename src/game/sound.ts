/**
 * Zero-dependency Web Audio synthesizer for Naeem's Pixel Run.
 * All tones are generated procedurally in code (no external MP3 dependencies).
 */
export class GameSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 40), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playLaneSwitch() {
    this.playTone(260, 420, 0.075, 'triangle', 0.06);
  }

  playJump() {
    this.playTone(220, 620, 0.16, 'sine', 0.09);
  }

  playSlide() {
    this.playTone(320, 120, 0.15, 'sawtooth', 0.045);
  }

  playCoin() {
    this.playTone(880, 1320, 0.09, 'triangle', 0.08);
    this.playTone(1320, 1760, 0.08, 'sine', 0.05, 0.045);
  }

  playStar() {
    this.playTone(660, 990, 0.11, 'triangle', 0.085, 0);
    this.playTone(990, 1320, 0.11, 'triangle', 0.085, 0.055);
    this.playTone(1320, 1980, 0.16, 'sine', 0.075, 0.11);
  }

  playMilestone() {
    this.playTone(523, 784, 0.12, 'triangle', 0.07, 0);
    this.playTone(784, 1046, 0.16, 'triangle', 0.07, 0.08);
  }

  playCrash() {
    this.playTone(190, 48, 0.34, 'sawtooth', 0.14);
    this.playTone(120, 38, 0.28, 'square', 0.08, 0.03);
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
