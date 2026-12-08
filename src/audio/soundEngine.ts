// Procedural Web Audio API documentary soundscape engine
// Never autoplays before user interaction. Produces warm, musical, original chapter soundscapes.

export type SoundMood = 'opening' | 'fireflies' | 'rain' | 'embers' | 'memorial' | 'victory' | 'dawn';

interface MoodConfig {
  frequencies: number[]; // harmonic drone chord in Hz
  filterCutoff: number;
  noiseLevel: number;
  noiseFilterFreq: number;
  noiseQ: number;
  lfoRate: number;
  waveType: OscillatorType;
  pulseRate?: number;
}

const MOOD_PRESETS: Record<SoundMood, MoodConfig> = {
  opening: {
    frequencies: [65.41, 98.0, 130.81, 196.0], // C2, G2, C3, G3 deep open fifth
    filterCutoff: 340,
    noiseLevel: 0.035,
    noiseFilterFreq: 280,
    noiseQ: 0.6,
    lfoRate: 0.09,
    waveType: 'sine',
  },
  fireflies: {
    // Chapter 01 — serene riverine Bengal tanpura-inspired fifth + major ninth
    frequencies: [73.42, 110.0, 146.83, 220.0, 293.66], // D2, A2, D3, A3, D4
    filterCutoff: 520,
    noiseLevel: 0.055,
    noiseFilterFreq: 420,
    noiseQ: 0.5,
    lfoRate: 0.14,
    waveType: 'triangle',
  },
  rain: {
    // Chapter 02 — somber monsoon dusk D minor
    frequencies: [73.42, 110.0, 130.81, 174.61], // D2, A2, C3, F3
    filterCutoff: 410,
    noiseLevel: 0.095,
    noiseFilterFreq: 950,
    noiseQ: 0.45,
    lfoRate: 0.18,
    waveType: 'sine',
  },
  embers: {
    // Chapter 03 — tense C minor struggle & wind
    frequencies: [65.41, 98.0, 155.56, 196.0], // C2, G2, Eb3, G3
    filterCutoff: 390,
    noiseLevel: 0.08,
    noiseFilterFreq: 340,
    noiseQ: 1.1,
    lfoRate: 0.28,
    waveType: 'sawtooth',
    pulseRate: 0.95,
  },
  memorial: {
    // Chapter 04 — solemn quiet E minor hollow drone
    frequencies: [82.41, 123.47, 164.81, 196.0], // E2, B2, E3, G3
    filterCutoff: 280,
    noiseLevel: 0.028,
    noiseFilterFreq: 260,
    noiseQ: 0.7,
    lfoRate: 0.07,
    waveType: 'sine',
  },
  victory: {
    // Chapter 05 — warm luminous D major seventh triumph
    frequencies: [73.42, 110.0, 146.83, 185.0, 220.0, 277.18], // D2, A2, D3, F#3, A3, C#4
    filterCutoff: 760,
    noiseLevel: 0.04,
    noiseFilterFreq: 520,
    noiseQ: 0.5,
    lfoRate: 0.16,
    waveType: 'triangle',
  },
  dawn: {
    // Chapter 06 — hopeful G major add9 horizon shimmer
    frequencies: [98.0, 146.83, 196.0, 246.94, 293.66], // G2, D3, G3, B3, D4
    filterCutoff: 680,
    noiseLevel: 0.042,
    noiseFilterFreq: 480,
    noiseQ: 0.55,
    lfoRate: 0.12,
    waveType: 'sine',
  },
};

class DocumentarySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private noiseGain: GainNode | null = null;
  private droneNodes: Array<{ osc: OscillatorNode; gain: GainNode }> = [];
  private droneFilter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private pulseInterval: number | null = null;

  private isEnabled = false;
  private ambientEnabled = true;
  private sfxEnabled = true;
  private volume = 0.55;
  private currentMood: SoundMood = 'opening';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    this.masterGain = master;

    const ambient = ctx.createGain();
    ambient.gain.value = this.ambientEnabled ? 1 : 0;
    ambient.connect(master);
    this.ambientGain = ambient;

    const sfx = ctx.createGain();
    sfx.gain.value = this.sfxEnabled ? 0.9 : 0;
    sfx.connect(master);
    this.sfxGain = sfx;

    // Shared drone low-pass filter
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 420;
    droneFilter.Q.value = 0.8;
    droneFilter.connect(ambient);
    this.droneFilter = droneFilter;

    // Subtle filter breathing LFO
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.12;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 75;
    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);
    lfo.start();
    this.lfo = lfo;
    this.lfoGain = lfoGain;

    // Filtered pink noise for river water / monsoon rain / wind
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const out = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 380;
    noiseFilter.Q.value = 0.6;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.04;

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ambient);
    noise.start();

    this.noiseSource = noise;
    this.noiseFilter = noiseFilter;
    this.noiseGain = noiseGain;

    this.applyMood(this.currentMood, true);
    return ctx;
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (enabled) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.42, now + 0.18);
      if (this.ambientGain) {
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.setValueAtTime(this.ambientEnabled ? 1 : 0, now);
      }
      if (this.ambientEnabled && this.currentMood === 'embers') {
        this.startPulse();
      }
    } else if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.03);
      this.stopPulse();
      const c = this.ctx;
      window.setTimeout(() => {
        if (!this.isEnabled && c.state === 'running') {
          void c.suspend();
        }
      }, 45);
    }
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.ctx && this.masterGain && this.isEnabled) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.42, this.ctx.currentTime, 0.1);
    }
  }

  public setAmbientEnabled(enabled: boolean) {
    this.ambientEnabled = enabled;
    if (this.ctx && this.ambientGain) {
      const now = this.ctx.currentTime;
      this.ambientGain.gain.cancelScheduledValues(now);
      this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
      this.ambientGain.gain.linearRampToValueAtTime(enabled ? 1 : 0, now + 0.04);
    }
    if (!enabled) this.stopPulse();
    else if (this.isEnabled && this.currentMood === 'embers') this.startPulse();
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
    if (this.ctx && this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(enabled ? 0.9 : 0, this.ctx.currentTime, 0.1);
    }
  }

  public setMood(mood: SoundMood) {
    if (this.currentMood === mood) return;
    this.currentMood = mood;
    if (!this.ctx) return;
    this.applyMood(mood, false);
  }

  private applyMood(mood: SoundMood, immediate: boolean) {
    const ctx = this.ctx;
    if (!ctx || !this.droneFilter || !this.noiseFilter || !this.noiseGain || !this.lfo) return;

    const cfg = MOOD_PRESETS[mood];
    const now = ctx.currentTime;
    const fade = immediate ? 0.05 : 1.1;

    // Fade out existing drone oscillators
    const oldNodes = this.droneNodes;
    this.droneNodes = [];
    for (const node of oldNodes) {
      try {
        node.gain.gain.cancelScheduledValues(now);
        node.gain.gain.setTargetAtTime(0.0001, now, fade * 0.45);
        node.osc.stop(now + fade + 0.8);
      } catch {
        // ignore stopped osc
      }
    }

    // Create new gentle chord oscillators with slight organic detune
    const baseAmp = cfg.waveType === 'sawtooth' ? 0.045 : 0.085;
    cfg.frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : cfg.waveType;
      osc.frequency.value = freq;
      osc.detune.value = (i % 2 === 0 ? 1 : -1) * (2.5 + i * 1.1);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      const target = baseAmp / Math.sqrt(cfg.frequencies.length) * (i === 0 ? 1.35 : 0.85);
      g.gain.setTargetAtTime(target, now, fade * 0.65);

      osc.connect(g);
      g.connect(this.droneFilter!);
      osc.start(now);

      this.droneNodes.push({ osc, gain: g });
    });

    this.droneFilter.frequency.setTargetAtTime(cfg.filterCutoff, now, fade * 0.7);
    this.noiseFilter.frequency.setTargetAtTime(cfg.noiseFilterFreq, now, fade * 0.7);
    this.noiseFilter.Q.setTargetAtTime(cfg.noiseQ, now, fade * 0.7);
    this.noiseGain.gain.setTargetAtTime(cfg.noiseLevel, now, fade * 0.7);
    this.lfo.frequency.setTargetAtTime(cfg.lfoRate, now, 0.5);

    this.stopPulse();
    if (cfg.pulseRate && this.isEnabled && this.ambientEnabled) {
      this.startPulse();
    }
  }

  private startPulse() {
    this.stopPulse();
    this.pulseInterval = window.setInterval(() => {
      if (!this.ctx || !this.ambientGain || !this.isEnabled || !this.ambientEnabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(58, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.28);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.09, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(g);
      g.connect(this.ambientGain);
      osc.start(now);
      osc.stop(now + 0.5);
    }, 1550);
  }

  private stopPulse() {
    if (this.pulseInterval !== null) {
      window.clearInterval(this.pulseInterval);
      this.pulseInterval = null;
    }
  }

  // Soft documentary transition whoosh
  public playTransition() {
    if (!this.isEnabled || !this.sfxEnabled || !this.ctx || !this.sfxGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const bufferLen = Math.floor(ctx.sampleRate * 0.65);
    const buf = ctx.createBuffer(1, bufferLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufferLen; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.18;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    filter.frequency.setValueAtTime(160, now);
    filter.frequency.exponentialRampToValueAtTime(720, now + 0.28);
    filter.frequency.exponentialRampToValueAtTime(180, now + 0.62);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.18);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.64);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.66);

    // Subtle deep resonant boom
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(98, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.55);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.linearRampToValueAtTime(0.14, now + 0.04);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    osc.connect(og);
    og.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.62);
  }

  // Delicate bell harmonic for hotspot click / lamp lighting
  public playChime(freq = 523.25, gainAmount = 0.08) {
    if (!this.isEnabled || !this.sfxEnabled || !this.ctx || !this.sfxGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const harmonic = ctx.createOscillator();
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 1.5, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainAmount, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    const hg = ctx.createGain();
    hg.gain.setValueAtTime(0.0001, now);
    hg.gain.linearRampToValueAtTime(gainAmount * 0.3, now + 0.03);
    hg.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

    osc.connect(g);
    harmonic.connect(hg);
    g.connect(this.sfxGain);
    hg.connect(this.sfxGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.2);
    harmonic.stop(now + 0.8);
  }

  public dispose() {
    this.stopPulse();
    try {
      this.noiseSource?.stop();
      this.lfo?.stop();
      void this.ctx?.close();
    } catch {
      // ignore
    }
    this.ctx = null;
  }
}

export const soundEngine = new DocumentarySoundEngine();
