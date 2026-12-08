import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import { soundEngine, type SoundMood } from './soundEngine';
import type { Language } from '../i18n/types';

export type AudioManifestMap = Record<string, string>;

interface AudioContextValue {
  enabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (v: boolean) => void;
  volume: number;
  setVolume: (v: number) => void;
  ambientEnabled: boolean;
  setAmbientEnabled: (v: boolean) => void;
  panelOpen: boolean;
  setPanelOpen: (v: boolean) => void;
  setMood: (mood: SoundMood, ambientKey?: string) => void;
  playTransition: () => void;
  playChime: (freq?: number, sfxSlot?: 'hotspot' | 'lamp') => void;
  isNarrating: boolean;
  narrationProgress: number;
  activeNarrationKey: string | null;
  narrationNotice: string | null;
  hasNarrationFor: (beatId: string, lang: Language) => boolean;
  isBeatNarrating: (beatId: string, lang: Language) => boolean;
  playBeatNarration: (
    beatId: string,
    lang: Language,
    opts?: { keepIfSameTrack?: boolean; notifyIfMissing?: boolean; userInitiated?: boolean }
  ) => void;
  stopNarration: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

// Track active fade animation frames per element so turning sound OFF cancels any in-flight fade immediately!
const activeFades = new WeakMap<HTMLAudioElement, number>();

function cancelFade(el: HTMLAudioElement) {
  const id = activeFades.get(el);
  if (id !== undefined) {
    cancelAnimationFrame(id);
    activeFades.delete(el);
  }
}

function stopAudioImmediately(el: HTMLAudioElement | null) {
  if (!el) return;
  cancelFade(el);
  el.volume = 0;
  el.pause();
}

function fadeAudio(
  el: HTMLAudioElement,
  toVolume: number,
  durationMs: number,
  onDone?: () => void
) {
  cancelFade(el);
  const from = el.volume;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / Math.max(16, durationMs));
    el.volume = Math.max(0, Math.min(1, from + (toVolume - from) * t));
    if (t < 1) {
      activeFades.set(el, requestAnimationFrame(step));
    } else {
      activeFades.delete(el);
      if (onDone) onDone();
    }
  };
  activeFades.set(el, requestAnimationFrame(step));
}

/** Extract chapter prefix from a beat id like "ch03-2" -> "ch03" */
function chapterKeyFromBeat(beatId: string): string | null {
  const m = beatId.match(/^(ch\d+)-\d+$/);
  return m ? m[1] : null;
}

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [enabled, setEnabled] = useState(false); // Never autoplay before user gesture
  const [volume, setVolumeState] = useState(0.7);
  const [ambientEnabled, setAmbientState] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);

  const [isNarrating, setIsNarrating] = useState(false);
  const [narrationProgress, setNarrationProgress] = useState(0);
  const [activeNarrationKey, setActiveNarrationKey] = useState<string | null>(null);
  const [narrationNotice, setNarrationNotice] = useState<string | null>(null);

  const [manifest, setManifest] = useState<AudioManifestMap>({});

  // Immediate synchronous ref so turning sound OFF stops everything with zero render lag
  const enabledRef = useRef(false);
  const ambientEnabledRef = useRef(true);
  const volumeRef = useRef(0.7);

  const musicElRef = useRef<HTMLAudioElement | null>(null);
  const ambientElRef = useRef<HTMLAudioElement | null>(null);
  const currentAmbientKeyRef = useRef<string>('opening');
  const currentMoodRef = useRef<SoundMood>('opening');
  const narrationElRef = useRef<HTMLAudioElement | null>(null);
  const activeKeyRef = useRef<string | null>(null);
  const rafProgressRef = useRef<number | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const rescanManifest = useCallback(async () => {
    try {
      const res = await fetch('/audio/manifest.json', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && typeof data.files === 'object') {
        setManifest(data.files);
      }
    } catch {
      // Static fallback
    }
  }, []);

  useEffect(() => {
    rescanManifest();
  }, [rescanManifest]);

  const resolveNarrationKey = useCallback(
    (beatId: string, lang: Language): string | null => {
      const exact = `narration/${lang}/${beatId}`;
      if (manifest[exact]) return exact;
      const chKey = chapterKeyFromBeat(beatId);
      if (chKey) {
        const chapterSlot = `narration/${lang}/${chKey}`;
        if (manifest[chapterSlot]) return chapterSlot;
      }
      return null;
    },
    [manifest]
  );

  const hasNarrationFor = useCallback(
    (beatId: string, lang: Language) => resolveNarrationKey(beatId, lang) !== null,
    [resolveNarrationKey]
  );

  const isBeatNarrating = useCallback(
    (beatId: string, lang: Language) => {
      if (!isNarrating || !activeNarrationKey) return false;
      const resolved = resolveNarrationKey(beatId, lang);
      return resolved !== null && activeNarrationKey === resolved;
    },
    [isNarrating, activeNarrationKey, resolveNarrationKey]
  );

  const showNotice = useCallback((msg: string) => {
    setNarrationNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNarrationNotice(null), 3200);
  }, []);

  const stopNarration = useCallback(() => {
    if (rafProgressRef.current) {
      cancelAnimationFrame(rafProgressRef.current);
      rafProgressRef.current = null;
    }
    if (narrationElRef.current) {
      stopAudioImmediately(narrationElRef.current);
      narrationElRef.current.currentTime = 0;
      narrationElRef.current = null;
    }
    activeKeyRef.current = null;
    setIsNarrating(false);
    setNarrationProgress(0);
    setActiveNarrationKey(null);
  }, []);

  // Optional background score (public/audio/music/theme.*)
  useEffect(() => {
    const themeUrl = manifest['music/theme'];
    if (!enabled || !ambientEnabled || !themeUrl) {
      stopAudioImmediately(musicElRef.current);
      return;
    }
    if (!musicElRef.current || musicElRef.current.dataset.src !== themeUrl) {
      stopAudioImmediately(musicElRef.current);
      const el = new Audio(themeUrl);
      el.dataset.src = themeUrl;
      el.loop = true;
      el.volume = 0;
      musicElRef.current = el;
    }
    const el = musicElRef.current;
    el.play().catch(() => {});
    fadeAudio(el, volume * 0.36, 450);
  }, [enabled, ambientEnabled, volume, manifest]);

  // Chapter ambient audio file (or subtle Web Audio synth fallback)
  const syncAmbient = useCallback(
    (mood: SoundMood, ambientKey: string, isOn: boolean, ambOn: boolean, vol: number) => {
      if (!isOn || !ambOn) {
        soundEngine.setAmbientEnabled(false);
        if (!isOn) soundEngine.setEnabled(false);
        stopAudioImmediately(ambientElRef.current);
        return;
      }

      const fileUrl = manifest[`ambient/${ambientKey}`];
      if (fileUrl) {
        soundEngine.setAmbientEnabled(false);
        if (ambientElRef.current && ambientElRef.current.dataset.src === fileUrl) {
          if (ambientElRef.current.paused) ambientElRef.current.play().catch(() => {});
          fadeAudio(ambientElRef.current, vol * 0.42, 350);
          return;
        }
        stopAudioImmediately(ambientElRef.current);
        const nextEl = new Audio(fileUrl);
        nextEl.dataset.src = fileUrl;
        nextEl.loop = true;
        nextEl.volume = 0;
        ambientElRef.current = nextEl;
        nextEl.play().catch(() => {});
        fadeAudio(nextEl, vol * 0.42, 550);
      } else {
        stopAudioImmediately(ambientElRef.current);
        ambientElRef.current = null;
        soundEngine.setVolume(vol * 0.42);
        soundEngine.setAmbientEnabled(true);
        soundEngine.setMood(mood);
        soundEngine.setEnabled(true);
      }
    },
    [manifest]
  );

  useEffect(() => {
    syncAmbient(currentMoodRef.current, currentAmbientKeyRef.current, enabled, ambientEnabled, volume);
  }, [enabled, ambientEnabled, volume, manifest, syncAmbient]);

  // Cinema ducking while narrator speaks (only when sound & ambience are ON!)
  useEffect(() => {
    if (!enabled || !ambientEnabled) return;
    const duck = isNarrating ? 0.28 : 1.0;
    if (musicElRef.current && !musicElRef.current.paused) {
      fadeAudio(musicElRef.current, volume * 0.36 * duck, 220);
    }
    if (ambientElRef.current && !ambientElRef.current.paused) {
      fadeAudio(ambientElRef.current, volume * 0.42 * duck, 220);
    }
    if (!ambientElRef.current) {
      soundEngine.setVolume(volume * 0.42 * duck);
    }
  }, [isNarrating, enabled, ambientEnabled, volume]);

  /**
   * Master switch: turning OFF kills ALL audio immediately (voice, music, ambience, Web Audio synth).
   */
  const setSoundEnabled = useCallback(
    (v: boolean) => {
      enabledRef.current = v;
      setEnabled(v);
      if (!v) {
        stopNarration();
        stopAudioImmediately(musicElRef.current);
        stopAudioImmediately(ambientElRef.current);
        soundEngine.setAmbientEnabled(false);
        soundEngine.setEnabled(false);
      } else {
        void rescanManifest();
        syncAmbient(
          currentMoodRef.current,
          currentAmbientKeyRef.current,
          true,
          ambientEnabledRef.current,
          volumeRef.current
        );
      }
    },
    [stopNarration, rescanManifest, syncAmbient]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled(!enabledRef.current);
  }, [setSoundEnabled]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    volumeRef.current = clamped;
    setVolumeState(clamped);
    if (enabledRef.current) {
      soundEngine.setVolume(clamped * 0.42);
      if (narrationElRef.current) {
        narrationElRef.current.volume = clamped;
      }
      if (musicElRef.current && !musicElRef.current.paused) {
        musicElRef.current.volume = clamped * 0.36;
      }
      if (ambientElRef.current && !ambientElRef.current.paused) {
        ambientElRef.current.volume = clamped * 0.42;
      }
    }
  }, []);

  const setAmbientEnabled = useCallback(
    (v: boolean) => {
      ambientEnabledRef.current = v;
      setAmbientState(v);
      if (!v) {
        stopAudioImmediately(musicElRef.current);
        stopAudioImmediately(ambientElRef.current);
        soundEngine.setAmbientEnabled(false);
      } else if (enabledRef.current) {
        syncAmbient(
          currentMoodRef.current,
          currentAmbientKeyRef.current,
          true,
          true,
          volumeRef.current
        );
      }
    },
    [syncAmbient]
  );

  const setMood = useCallback(
    (mood: SoundMood, ambientKey?: string) => {
      currentMoodRef.current = mood;
      if (ambientKey) currentAmbientKeyRef.current = ambientKey;
      if (!enabledRef.current || !ambientEnabledRef.current) return;
      syncAmbient(mood, currentAmbientKeyRef.current, true, true, volumeRef.current);
    },
    [syncAmbient]
  );

  const playTransition = useCallback(() => {
    if (!enabledRef.current || !ambientEnabledRef.current) return;
    const url = manifest['sfx/transition'];
    if (url) {
      const el = new Audio(url);
      el.volume = Math.min(1, volumeRef.current * 0.4);
      el.play().catch(() => {});
    } else {
      soundEngine.playTransition();
    }
  }, [manifest]);

  const playChime = useCallback(
    (freq?: number, sfxSlot: 'hotspot' | 'lamp' = 'hotspot') => {
      if (!enabledRef.current || !ambientEnabledRef.current) return;
      const url = manifest[`sfx/${sfxSlot}`];
      if (url) {
        const el = new Audio(url);
        el.volume = Math.min(1, volumeRef.current * 0.5);
        el.play().catch(() => {});
      } else {
        soundEngine.playChime(freq);
      }
    },
    [manifest]
  );

  const playBeatNarration = useCallback(
    (
      beatId: string,
      lang: Language,
      opts: { keepIfSameTrack?: boolean; notifyIfMissing?: boolean; userInitiated?: boolean } = {}
    ) => {
      // Never start voice when master sound is OFF unless user explicitly clicked a Play button
      if (!enabledRef.current && !opts.userInitiated) {
        return;
      }

      const resolvedKey = resolveNarrationKey(beatId, lang);

      // If user explicitly clicked Play while Sound was OFF, switch master indicator to ON
      // so clicking "Sound: On" always stops everything cleanly!
      if (opts.userInitiated && !enabledRef.current && resolvedKey) {
        enabledRef.current = true;
        setEnabled(true);
      }

      // Keep playing seamlessly across scenes inside the same chapter!
      if (
        opts.keepIfSameTrack &&
        resolvedKey &&
        activeKeyRef.current === resolvedKey &&
        narrationElRef.current &&
        !narrationElRef.current.ended
      ) {
        return;
      }

      stopNarration();

      if (!resolvedKey) {
        if (opts.notifyIfMissing) {
          showNotice(
            lang === 'bn'
              ? 'এই অধ্যায়ের বাংলা ভয়েস পাওয়া যায়নি।'
              : 'Voice track not found for this chapter.'
          );
        }
        return;
      }

      const fileUrl = manifest[resolvedKey];
      const el = new Audio(fileUrl);
      el.volume = volumeRef.current;
      narrationElRef.current = el;
      activeKeyRef.current = resolvedKey;
      setActiveNarrationKey(resolvedKey);
      setNarrationNotice(null);

      const tick = () => {
        if (narrationElRef.current !== el || !enabledRef.current) return;
        if (el.duration && Number.isFinite(el.duration) && el.duration > 0) {
          setNarrationProgress(Math.min(1, el.currentTime / el.duration));
        }
        if (!el.paused && !el.ended) {
          rafProgressRef.current = requestAnimationFrame(tick);
        }
      };

      el.onplay = () => {
        if (!enabledRef.current) {
          stopAudioImmediately(el);
          return;
        }
        setIsNarrating(true);
        rafProgressRef.current = requestAnimationFrame(tick);
      };
      el.onended = () => {
        if (narrationElRef.current === el) {
          activeKeyRef.current = null;
          setIsNarrating(false);
          setNarrationProgress(0);
          setActiveNarrationKey(null);
        }
      };
      el.onerror = () => {
        if (narrationElRef.current === el) {
          activeKeyRef.current = null;
          setIsNarrating(false);
          setNarrationProgress(0);
          setActiveNarrationKey(null);
        }
      };
      el.play().catch(() => {});
    },
    [resolveNarrationKey, manifest, stopNarration, showNotice]
  );

  useEffect(() => {
    return () => {
      stopNarration();
      stopAudioImmediately(musicElRef.current);
      stopAudioImmediately(ambientElRef.current);
      soundEngine.setEnabled(false);
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, [stopNarration]);

  return (
    <AudioCtx.Provider
      value={{
        enabled,
        toggleSound,
        setSoundEnabled,
        volume,
        setVolume,
        ambientEnabled,
        setAmbientEnabled,
        panelOpen,
        setPanelOpen,
        setMood,
        playTransition,
        playChime,
        isNarrating,
        narrationProgress,
        activeNarrationKey,
        narrationNotice,
        hasNarrationFor,
        isBeatNarrating,
        playBeatNarration,
        stopNarration,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}
