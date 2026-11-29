/**
 * Lightweight Web Audio API synthesizer for Mumbai street SFX
 * (Auto-rickshaw / Kaali-Peeli horn, BEST bus air horn, door click).
 * Fails gracefully if audio context is unavailable or blocked.
 */
export class SoundFX {
  private ctx: AudioContext | null = null;
  private hornOscA: OscillatorNode | null = null;
  private hornOscB: OscillatorNode | null = null;
  private hornGain: GainNode | null = null;
  private isHornPlaying = false;

  private sirenOsc: OscillatorNode | null = null;
  private sirenLfo: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;
  private isSirenPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public startHorn(freqs: [number, number]): void {
    if (this.isHornPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 0.03);
    gain.connect(ctx.destination);

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscB.type = 'triangle';
    oscA.frequency.setValueAtTime(freqs[0], ctx.currentTime);
    oscB.frequency.setValueAtTime(freqs[1], ctx.currentTime);

    oscA.connect(gain);
    oscB.connect(gain);
    oscA.start();
    oscB.start();

    this.hornOscA = oscA;
    this.hornOscB = oscB;
    this.hornGain = gain;
    this.isHornPlaying = true;
  }

  public stopHorn(): void {
    if (!this.isHornPlaying || !this.ctx || !this.hornGain) return;
    const now = this.ctx.currentTime;
    this.hornGain.gain.cancelScheduledValues(now);
    this.hornGain.gain.setValueAtTime(Math.max(this.hornGain.gain.value, 0.001), now);
    this.hornGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    const oscA = this.hornOscA;
    const oscB = this.hornOscB;
    setTimeout(() => {
      oscA?.stop();
      oscB?.stop();
      oscA?.disconnect();
      oscB?.disconnect();
    }, 70);

    this.hornOscA = null;
    this.hornOscB = null;
    this.hornGain = null;
    this.isHornPlaying = false;
  }

  public playDoorClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.06);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  private playTone(freq: number, delay: number, duration: number, type: OscillatorType = 'sine'): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.08, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  }

  public playPickupChime(): void {
    this.playTone(523.25, 0, 0.11, 'triangle');
    this.playTone(659.25, 0.09, 0.16, 'triangle');
  }

  public playCashRegister(): void {
    this.playTone(587.33, 0, 0.1, 'triangle');
    this.playTone(783.99, 0.08, 0.1, 'triangle');
    this.playTone(1046.5, 0.16, 0.22, 'triangle');
  }

  public playHealSound(): void {
    this.playTone(440, 0, 0.12, 'sine');
    this.playTone(554.37, 0.09, 0.18, 'sine');
  }

  public startPoliceSiren(): void {
    if (this.isSirenPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.connect(ctx.destination);

    // Smooth sine wave wail instead of harsh sawtooth beeping
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, ctx.currentTime);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(1.15, ctx.currentTime);

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(115, ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    osc.connect(gain);
    lfo.start();
    osc.start();

    this.sirenOsc = osc;
    this.sirenLfo = lfo;
    this.sirenGain = gain;
    this.isSirenPlaying = true;
  }

  public updatePoliceSirenProximity(closestDist: number): void {
    if (!this.isSirenPlaying || !this.ctx || !this.sirenGain) return;
    // Only faintly audible as police approach within 55m, peaking softly at 0.016
    const factor = Math.max(0, Math.min(1, 1 - closestDist / 55));
    const targetVol = 0.001 + factor * factor * 0.015;
    this.sirenGain.gain.setTargetAtTime(targetVol, this.ctx.currentTime, 0.08);
  }

  public stopPoliceSiren(): void {
    if (!this.isSirenPlaying || !this.ctx || !this.sirenGain) return;
    const now = this.ctx.currentTime;
    this.sirenGain.gain.cancelScheduledValues(now);
    this.sirenGain.gain.setValueAtTime(Math.max(this.sirenGain.gain.value, 0.001), now);
    this.sirenGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    const osc = this.sirenOsc;
    const lfo = this.sirenLfo;
    setTimeout(() => {
      osc?.stop();
      lfo?.stop();
      osc?.disconnect();
      lfo?.disconnect();
    }, 90);

    this.sirenOsc = null;
    this.sirenLfo = null;
    this.sirenGain = null;
    this.isSirenPlaying = false;
  }

  public playCrimeAlert(): void {
    this.playTone(340, 0, 0.08, 'sine');
  }

  public playBustedSound(): void {
    this.playTone(220, 0, 0.15, 'sawtooth');
    this.playTone(164.81, 0.15, 0.15, 'sawtooth');
    this.playTone(110, 0.3, 0.35, 'sawtooth');
  }

  public playWeaponSwitch(): void {
    this.playTone(520, 0, 0.045, 'triangle');
  }

  public playPistolShot(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.09);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  public playAKShot(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.07);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  public playRpgLaunch(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const sampleCount = Math.floor(ctx.sampleRate * 0.32);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(480, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  public playGrenadeThrow(): void {
    this.playTone(260, 0, 0.07, 'sine');
  }

  public playPunchHit(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  public playCrashThud(intensity = 1): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.16);
    gain.gain.setValueAtTime(Math.min(0.14, 0.05 * intensity), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playExplosion(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Deep sub-bass boom
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(24, now + 0.55);
    oscGain.gain.setValueAtTime(0.24, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.62);

    // Filtered white-noise blast
    const sampleCount = Math.floor(ctx.sampleRate * 0.55);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(120, now + 0.55);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.18, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
  }

  /**
   * Natural short Indie stray dog bark (woof)
   */
  public playDogBark(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.12);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    // Subtle nasal bandpass formant filter for authentic canine bark
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);
    filter.Q.setValueAtTime(3.2, now);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.16);
  }

  /**
   * Low rumbling jet engine flyover whoosh for overhead commercial aeroplanes
   */
  public playJetFlyover(volume = 0.14): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Filtered pink/white noise turbine roar
    const duration = 4.2;
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      data[i] = (b0 + b1 + b2) * 0.18;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);
    filter.frequency.linearRampToValueAtTime(580, now + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(180, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + duration * 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
  }
}
