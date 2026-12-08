import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import type { StoryBeat } from '../i18n/types';
import { CHAPTERS } from '../data/chapters';
import { useLanguage } from '../i18n/LanguageContext';
import { useAudio } from '../audio/AudioContext';

interface AudioPanelProps {
  currentBeat: StoryBeat | null;
  isOnOpening: boolean;
}

/**
 * Calm, razor-minimal sound popover:
 * just Volume, Ambience toggle, Voice Play/Stop, and an optional Transcript dropdown.
 */
export const AudioPanel: React.FC<AudioPanelProps> = ({ currentBeat, isOnOpening }) => {
  const { lang, t } = useLanguage();
  const {
    enabled,
    toggleSound,
    volume,
    setVolume,
    ambientEnabled,
    setAmbientEnabled,
    panelOpen,
    setPanelOpen,
    isBeatNarrating,
    hasNarrationFor,
    playBeatNarration,
    stopNarration,
  } = useAudio();

  const [showTranscript, setShowTranscript] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!panelOpen) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-audio-trigger="true"]')) return;
      if (boxRef.current && !boxRef.current.contains(target as Node)) {
        setPanelOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [panelOpen, setPanelOpen]);

  if (!panelOpen) return null;

  const beatId = isOnOpening ? 'opening' : currentBeat?.id || 'ch01-1';
  const chapter = currentBeat ? CHAPTERS[currentBeat.chapterIndex] : null;
  const playing = isBeatNarrating(beatId, lang);
  const voiceReady = hasNarrationFor(beatId, lang);

  const transcript = isOnOpening
    ? lang === 'bn'
      ? 'বাংলাদেশ। একটি গল্প, একটি সংগ্রাম, একটি বিজয়।'
      : 'Bangladesh. A story, a struggle, a victory.'
    : currentBeat
    ? t(currentBeat.caption)
    : '';

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-label={lang === 'en' ? 'Sound controls' : 'শব্দ নিয়ন্ত্রণ'}
      data-no-drag="true"
      className="fixed left-4 right-4 top-[calc(3.5rem+env(safe-area-inset-top))] z-[65] max-h-[75dvh] max-w-[320px] overflow-y-auto border border-white/15 bg-[#111211]/95 p-4 text-[#F5F5F0] shadow-2xl backdrop-blur-md sm:left-24 sm:right-auto sm:top-[calc(4rem+env(safe-area-inset-top))] sm:w-[276px] md:left-28"
    >
      {/* Sound On / Off + Volume */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={toggleSound}
          className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F5F0] hover:text-[#F42A41]"
        >
          {enabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#F42A41]" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#A5A5A5]" />
          )}
          <span>{enabled ? (lang === 'en' ? 'On' : 'চালু') : lang === 'en' ? 'Muted' : 'বন্ধ'}</span>
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          aria-label={lang === 'en' ? 'Volume' : 'শব্দমাত্রা'}
          className="w-28 accent-[#F42A41]"
        />
      </div>

      {/* Simple Ambience row */}
      <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
        <span className="text-[#A5A5A5]">{lang === 'en' ? 'Ambience' : 'আবহ সংগীত'}</span>
        <button
          type="button"
          onClick={() => setAmbientEnabled(!ambientEnabled)}
          className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
            ambientEnabled ? 'text-[#F5F5F0]' : 'text-[#A5A5A5]/60'
          }`}
        >
          {ambientEnabled ? (lang === 'en' ? 'On' : 'চালু') : lang === 'en' ? 'Off' : 'বন্ধ'}
        </button>
      </div>

      {/* Simple Voice Play / Stop row */}
      <div className="mt-2.5 flex items-center justify-between text-[11px]">
        <span className="text-[#A5A5A5]">{lang === 'en' ? 'Voice' : 'ধারাভাষ্য'}</span>
        <button
          type="button"
          onClick={() => {
            if (playing) stopNarration();
            else playBeatNarration(beatId, lang, { notifyIfMissing: true, userInitiated: true });
          }}
          className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ${
            voiceReady ? 'text-[#F42A41] hover:text-white' : 'text-[#A5A5A5]/60'
          }`}
        >
          {playing ? <Square className="h-2.5 w-2.5 fill-current" /> : <Play className="h-2.5 w-2.5 fill-current" />}
          <span>
            {playing
              ? lang === 'en'
                ? 'Stop'
                : 'থামান'
              : voiceReady
              ? lang === 'en'
                ? 'Play'
                : 'শুনুন'
              : lang === 'en'
              ? 'Soon'
              : 'শীঘ্রই'}
          </span>
        </button>
      </div>

      {/* Optional collapsible transcript */}
      {transcript && (
        <div className="mt-3 border-t border-white/10 pt-2.5">
          <button
            type="button"
            onClick={() => setShowTranscript((s) => !s)}
            className="flex w-full items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A5A5A5] hover:text-[#F5F5F0]"
          >
            <span>{lang === 'en' ? 'Transcript' : 'লিখিত রূপ'}</span>
            <ChevronDown
              className={`h-3 w-3 transition-transform ${showTranscript ? 'rotate-180' : ''}`}
            />
          </button>
          {showTranscript && (
            <div className="mt-2 max-h-28 overflow-y-auto pr-1 text-[11.5px] leading-relaxed text-[#F5F5F0]/80">
              {chapter && (
                <p className="mb-1 text-[9.5px] uppercase tracking-[0.16em] text-[#F42A41]">
                  {t(chapter.title)}
                </p>
              )}
              <p>{transcript}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
