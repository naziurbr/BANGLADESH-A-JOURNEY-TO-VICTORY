import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Volume2,
  Square,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Flame,
  X,
  RotateCcw,
} from 'lucide-react';
import gsap from 'gsap';
import type { HotspotItem, PageId, SceneTone } from '../i18n/types';
import { CHAPTERS } from '../data/chapters';
import { STORY_BEATS, OPENING_BEAT_SHADER, firstBeatIndexForChapter } from '../data/storyBeats';
import { useLanguage } from '../i18n/LanguageContext';
import { useAudio } from '../audio/AudioContext';
import { UI } from '../i18n/ui';
import { StoryWebGLCanvas } from '../three/StoryWebGLCanvas';
import { AtmosphericParticles } from '../three/AtmosphericParticles';
import { BangladeshFlag3D } from '../three/BangladeshFlag3D';
import { ForegroundSilhouettes } from './ForegroundSilhouettes';
import { DragScrubber } from './DragScrubber';
import { ArtifactDrawer } from './ArtifactDrawer';
import { TimelineDrawer } from './TimelineDrawer';
import { SectorMapModal } from './SectorMapModal';
import { EraComparisonSlider } from './EraComparisonSlider';

interface StoryExperienceProps {
  showOpening: boolean;
  beatIndex: number;
  reducedMotion: boolean;
  overlayBlocked: boolean;
  onEnterStory: () => void;
  onSelectBeat: (nextBeat: number) => void;
  onReturnToOpening: () => void;
  onNavigatePage: (page: PageId) => void;
  onToneChange: (tone: SceneTone) => void;
}

interface FloatingLamp {
  id: number;
  x: number;
  y: number;
  delay: number;
}

const DRAG_THRESHOLD_PX = 105;

export const StoryExperience: React.FC<StoryExperienceProps> = ({
  showOpening,
  beatIndex,
  reducedMotion,
  overlayBlocked,
  onEnterStory,
  onSelectBeat,
  onReturnToOpening,
  onNavigatePage,
  onToneChange,
}) => {
  const { lang, t, n } = useLanguage();
  const {
    enabled: soundEnabled,
    narrationProgress,
    narrationNotice,
    hasNarrationFor,
    isBeatNarrating: checkBeatNarrating,
    playBeatNarration,
    stopNarration,
    playTransition,
    playChime,
  } = useAudio();

  const currentBeat = STORY_BEATS[beatIndex] || STORY_BEATS[0];
  const currentChapter = CHAPTERS[currentBeat.chapterIndex] || CHAPTERS[0];
  const sceneTone: SceneTone = showOpening ? 'dark' : currentBeat.tone;
  const isLight = sceneTone === 'light';

  // Report adaptive ink tone to FloatingChrome
  useEffect(() => {
    onToneChange(sceneTone);
  }, [sceneTone, onToneChange]);

  // Opening 6-step cinematic reveal progress [0..1]
  const [reveal, setReveal] = useState(reducedMotion ? 1 : 0);
  const [introDone, setIntroDone] = useState(reducedMotion);
  const openingTitleRef = useRef<HTMLDivElement | null>(null);
  const openingFlagRef = useRef<HTMLDivElement | null>(null);
  const openingScrubRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showOpening) {
      setReveal(1);
      setIntroDone(true);
      return;
    }
    if (reducedMotion) {
      setReveal(1);
      setIntroDone(true);
      return;
    }
    setReveal(0);
    setIntroDone(false);

    const obj = { r: 0 };
    const tl = gsap.timeline({
      onComplete: () => setIntroDone(true),
    });

    tl.to(obj, {
      r: 0.45,
      duration: 0.75,
      ease: 'power2.out',
      onUpdate: () => setReveal(obj.r),
    })
      .to(obj, {
        r: 1,
        duration: 1.2,
        ease: 'power2.inOut',
        onUpdate: () => setReveal(obj.r),
      })
      .fromTo(
        openingFlagRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
        '-=0.55'
      )
      .fromTo(
        openingTitleRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
        '-=0.45'
      )
      .fromTo(
        openingScrubRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.35'
      );

    return () => {
      tl.kill();
    };
  }, [showOpening, reducedMotion]);

  // Interactive pointer parallax (ref for WebGL, throttled state for foreground SVG)
  const pointerRef = useRef({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [flagWind, setFlagWind] = useState(0);

  // Drag-scrub vertical progression state
  const [scrub, setScrub] = useState(0); // signed [-1..1]
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{ y: number; x: number; moved: boolean; id: number } | null>(null);
  const wheelLockRef = useRef<number>(0);

  // Brief poetic chapter-title flash when crossing chapters
  const [chapterFlash, setChapterFlash] = useState<number | null>(null);
  const prevChapterRef = useRef<number>(currentBeat.chapterIndex);

  useEffect(() => {
    if (showOpening) {
      prevChapterRef.current = -1;
      setChapterFlash(null);
      return;
    }
    if (prevChapterRef.current !== currentBeat.chapterIndex) {
      prevChapterRef.current = currentBeat.chapterIndex;
      if (!reducedMotion) {
        setChapterFlash(currentBeat.chapterIndex);
        const timer = window.setTimeout(() => setChapterFlash(null), 1350);
        return () => window.clearTimeout(timer);
      }
    }
  }, [showOpening, currentBeat.chapterIndex, reducedMotion]);

  // Keep voice synchronized with scene & language:
  // - If sound is ON: plays current beat/chapter track (uninterrupted within same chapter!)
  // - If sound is OFF and user manually hit Play on a chapter: stops when leaving that track/language
  const activeKeyOnRef = useRef<string | null>(null);
  useEffect(() => {
    const id = showOpening ? 'opening' : currentBeat.id;
    const tag = `${lang}:${id.split('-')[0]}`;
    if (soundEnabled) {
      playBeatNarration(id, lang, { keepIfSameTrack: true, notifyIfMissing: false });
    } else if (activeKeyOnRef.current && activeKeyOnRef.current !== tag) {
      stopNarration();
    }
    activeKeyOnRef.current = tag;
  }, [showOpening, currentBeat.id, lang, soundEnabled, playBeatNarration, stopNarration]);

  // Drawers & modals inside the documentary
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotItem | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [sectorMapOpen, setSectorMapOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [tributeOpen, setTributeOpen] = useState(false);
  const [lamps, setLamps] = useState<FloatingLamp[]>([
    { id: 1, x: 26, y: 74, delay: 0 },
    { id: 2, x: 47, y: 69, delay: 0.6 },
    { id: 3, x: 67, y: 76, delay: 1.1 },
  ]);

  const anyModalOpen =
    overlayBlocked ||
    selectedHotspot !== null ||
    notesOpen ||
    timelineOpen ||
    sectorMapOpen ||
    compareOpen ||
    tributeOpen;

  // Close transient drawers on beat change
  useEffect(() => {
    setSelectedHotspot(null);
    setNotesOpen(false);
  }, [beatIndex, showOpening]);

  // Resolve hotspots visible in current beat
  const beatHotspots = useMemo(() => {
    if (showOpening) return [];
    return currentBeat.hotspotIds
      .map((hid) => {
        const found = currentChapter.hotspots.find((h) => h.id === hid);
        if (!found) return null;
        const override = currentBeat.hotspotOverrides?.[hid];
        return override ? { ...found, x: override.x, y: override.y } : found;
      })
      .filter(Boolean) as HotspotItem[];
  }, [showOpening, currentBeat, currentChapter]);

  // Preload next & previous beat images so WebGL transitions are instant
  const previewBeat = useMemo(() => {
    if (showOpening) return STORY_BEATS[0];
    if (scrub < -0.02 && beatIndex > 0) return STORY_BEATS[beatIndex - 1];
    if (beatIndex < STORY_BEATS.length - 1) return STORY_BEATS[beatIndex + 1];
    return undefined;
  }, [showOpening, scrub, beatIndex]);

  const advanceNext = useCallback(() => {
    if (showOpening) {
      playTransition();
      onEnterStory();
      return;
    }
    if (beatIndex < STORY_BEATS.length - 1) {
      playTransition();
      onSelectBeat(beatIndex + 1);
    } else {
      setTributeOpen(true);
    }
  }, [showOpening, beatIndex, playTransition, onEnterStory, onSelectBeat]);

  const advancePrev = useCallback(() => {
    if (showOpening) return;
    if (beatIndex > 0) {
      playTransition();
      onSelectBeat(beatIndex - 1);
    } else {
      playTransition();
      onReturnToOpening();
    }
  }, [showOpening, beatIndex, playTransition, onSelectBeat, onReturnToOpening]);

  // Pointer drag handlers (vertical drag down -> next beat; touch swipe up -> next beat)
  const beginDrag = useCallback(
    (e: React.PointerEvent) => {
      if (anyModalOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-no-drag="true"]')) return;
      dragOriginRef.current = { y: e.clientY, x: e.clientX, moved: false, id: e.pointerId };
      setIsDragging(true);
    },
    [anyModalOpen]
  );

  useEffect(() => {
    let rafPtr = 0;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerRef.current = { x: nx, y: ny };

      if (!rafPtr) {
        rafPtr = requestAnimationFrame(() => {
          rafPtr = 0;
          setPointer({ x: pointerRef.current.x, y: pointerRef.current.y });
          if (currentBeat.specialAction === 'flag3d') {
            setFlagWind(pointerRef.current.x * 0.9);
          }
        });
      }

      const origin = dragOriginRef.current;
      if (!origin || origin.id !== e.pointerId) return;

      const dy = e.clientY - origin.y;
      if (Math.abs(dy) > 6) origin.moved = true;

      // On touch devices, swiping UP (dy < 0) naturally advances forward; on mouse, dragging DOWN (dy > 0) matches "Click & Drag Down to Explore"!
      const directional = e.pointerType === 'touch' ? -dy : dy;
      const normalized = Math.max(-1, Math.min(1, directional / DRAG_THRESHOLD_PX));

      if (showOpening && normalized < 0) {
        setScrub(0);
      } else if (!showOpening && beatIndex === STORY_BEATS.length - 1 && normalized > 0) {
        setScrub(normalized * 0.35);
      } else {
        setScrub(normalized);
      }
    };

    const finishDrag = (e: PointerEvent) => {
      const origin = dragOriginRef.current;
      if (!origin || origin.id !== e.pointerId) return;

      const dy = e.clientY - origin.y;
      const directional = e.pointerType === 'touch' ? -dy : dy;
      dragOriginRef.current = null;
      setIsDragging(false);

      if (directional >= DRAG_THRESHOLD_PX * 0.68) {
        setScrub(0);
        advanceNext();
      } else if (directional <= -DRAG_THRESHOLD_PX * 0.68 && !showOpening) {
        setScrub(0);
        advancePrev();
      } else {
        setScrub(0);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    return () => {
      if (rafPtr) cancelAnimationFrame(rafPtr);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
    };
  }, [advanceNext, advancePrev, showOpening, beatIndex, currentBeat.specialAction]);

  // Smooth wheel / trackpad & keyboard progression
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (anyModalOpen) return;
      if (Math.abs(e.deltaY) < 22) return;
      const now = performance.now();
      if (now - wheelLockRef.current < 820) return;
      wheelLockRef.current = now;
      if (e.deltaY > 0) advanceNext();
      else advancePrev();
    };

    const onKey = (e: KeyboardEvent) => {
      if (anyModalOpen) {
        if (e.key === 'Escape') {
          setSelectedHotspot(null);
          setNotesOpen(false);
          setTimelineOpen(false);
          setSectorMapOpen(false);
          setCompareOpen(false);
          setTributeOpen(false);
        }
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        advanceNext();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        advancePrev();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, [anyModalOpen, advanceNext, advancePrev]);

  const handleLightLamp = () => {
    playChime(528, 'lamp');
    setLamps((prev) => [
      ...prev.slice(-14),
      {
        id: Date.now(),
        x: 18 + Math.random() * 64,
        y: 62 + Math.random() * 20,
        delay: Math.random() * 1.2,
      },
    ]);
  };

  const hasBeatVoice = hasNarrationFor(currentBeat.id, lang);
  const isBeatNarrating = checkBeatNarrating(currentBeat.id, lang);

  const handleToggleBeatNarration = () => {
    if (isBeatNarrating) {
      stopNarration();
    } else {
      playBeatNarration(currentBeat.id, lang, { notifyIfMissing: true, userInitiated: true });
    }
  };

  const activeImage = showOpening ? '/images/scenes/opening-river-paint.jpg' : currentBeat.image;
  const activeGrade = showOpening ? OPENING_BEAT_SHADER : currentBeat.shader;
  const activeFg = showOpening ? 'banyan' : currentBeat.foreground;
  const isVictoryClimax = !showOpening && currentBeat.specialAction === 'flag3d';
  const isClosingLight = !showOpening && currentBeat.specialAction === 'closing';

  const ringCirc = 2 * Math.PI * 14;

  return (
    <>
    <main
      id="main-content"
      onPointerDown={beginDrag}
      data-cursor="DRAG"
      aria-label={t(UI.a11y.chapterRegion)}
      className="fixed inset-0 h-[100dvh] w-screen overflow-hidden select-none touch-none bg-[#090a09]"
    >
      {/* 1. PERSISTENT THREE.JS WEBGL ILLUSTRATED CANVAS */}
      <StoryWebGLCanvas
        image={activeImage}
        previewImage={previewBeat?.image}
        grade={activeGrade}
        previewGrade={previewBeat?.shader}
        scrub={scrub}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        reveal={reveal}
      />

      {/* 2. ATMOSPHERIC PARTICLES (subtle fireflies / rain / embers / vigil / victory / dawn) */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isLight ? 0.22 : showOpening ? 0.42 : isVictoryClimax ? 0.92 : 0.65,
        }}
        aria-hidden="true"
      >
        <AtmosphericParticles
          mood={showOpening ? 'fireflies' : currentBeat.particleMood}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* 3. CHAPTER 05 CLIMAX: LIVE 3D GLSL WAVING BANGLADESH FLAG */}
      {isVictoryClimax && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[7dvh] z-10 mx-auto h-[29dvh] min-h-[155px] w-[min(90vw,680px)] sm:top-[7dvh] sm:h-[38dvh] lg:top-[6dvh] lg:h-[42dvh]"
          style={{
            transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -8}px, 0) scale(${1 + Math.abs(scrub) * 0.08})`,
            transition: 'transform 160ms ease-out',
          }}
        >
          <BangladeshFlag3D
            windBoost={flagWind}
            reducedMotion={reducedMotion}
            className="h-full w-full"
          />
        </div>
      )}

      {/* 4. CHAPTER 04 VIGIL: INTERACTIVE FLOATING PRODIP LAMPS */}
      {!showOpening && currentBeat.specialAction === 'lamp' && (
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          {lamps.map((lamp) => (
            <div
              key={lamp.id}
              className="absolute flex flex-col items-center"
              style={{
                left: `${lamp.x}%`,
                top: `${lamp.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <span
                className="flame-flicker h-3.5 w-2 rounded-full bg-gradient-to-t from-amber-500 via-yellow-200 to-white shadow-[0_0_24px_rgba(255,196,92,0.95)]"
                style={{ animationDelay: `${lamp.delay}s` }}
              />
              <span className="h-1.5 w-5 rounded-b-full bg-amber-900/90 shadow-[0_6px_18px_rgba(255,180,80,0.45)]" />
            </div>
          ))}
        </div>
      )}

      {/* 5. MULTI-LAYER FOREGROUND SILHOUETTE PARALLAX FRAMING */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <ForegroundSilhouettes
          type={activeFg}
          tone={sceneTone}
          scrub={scrub}
          pointer={pointer}
          reducedMotion={reducedMotion}
          intense={showOpening}
        />
      </div>

      {/* 6. SOFT READABILITY FEATHERING (zero boxes or borders!) */}
      {!isLight && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[44vh]"
          style={{
            background: showOpening
              ? 'linear-gradient(to top, rgba(8,9,9,0.72) 0%, rgba(8,9,9,0.18) 55%, transparent 100%)'
              : 'linear-gradient(to top, rgba(8,9,9,0.84) 0%, rgba(8,9,9,0.36) 52%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      )}
      {showOpening && (
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse 56% 42% at 50% 47%, rgba(16,17,15,0.42) 0%, rgba(10,11,10,0.14) 65%, rgba(6,7,6,0.52) 100%)',
          }}
          aria-hidden="true"
        />
      )}
      {isLight && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[36vh]"
          style={{
            background:
              'linear-gradient(to top, rgba(244,240,232,0.88) 0%, rgba(244,240,232,0.45) 55%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* 7. OPENING OVERLAY — pure Zendetta-caliber bare typography + single red target dot */}
      {showOpening && (
        <div
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
          style={{
            opacity: Math.max(0, 1 - Math.abs(scrub) * 1.15),
            transform: `translate3d(0, ${scrub * -24}px, 0) scale(${1 + Math.abs(scrub) * 0.04})`,
          }}
        >
          {/* Subtle iconic emblem (exact 10:6 ratio, 9/20 offset red sun) */}
          <div
            ref={openingFlagRef}
            className="mb-5 flex items-center gap-3 opacity-0"
            style={reducedMotion ? { opacity: 1 } : undefined}
          >
            <span className="h-px w-8 bg-[#F42A41]/70" />
            <span
              className="relative inline-block h-[18px] w-[30px] bg-[#006A4E] shadow-[0_4px_20px_rgba(0,0,0,0.55)]"
              aria-hidden="true"
            >
              <span
                className="absolute top-1/2 h-[12px] w-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F42A41]"
                style={{ left: '45%' }}
              />
            </span>
            <span className="h-px w-8 bg-[#F42A41]/70" />
          </div>

          <div
            ref={openingTitleRef}
            className="opacity-0"
            style={reducedMotion ? { opacity: 1 } : undefined}
          >
            <h1
              className={`text-[#F5F5F0] drop-shadow-[0_6px_38px_rgba(0,0,0,0.65)] ${
                lang === 'bn'
                  ? 'font-bn text-[clamp(2.85rem,11vw,8.4rem)] font-bold leading-[1.12] tracking-[0.01em]'
                  : 'font-display-en text-[clamp(2.2rem,9.2vw,7.4rem)] font-black uppercase leading-[0.95] tracking-[0.06em]'
              }`}
            >
              {t(UI.opening.title)}
            </h1>
            <p
              className={`mt-3 font-medium text-[#F5F5F0]/95 drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)] ${
                lang === 'bn'
                  ? 'font-bn text-[clamp(1.05rem,2.5vw,1.65rem)]'
                  : 'text-[clamp(0.95rem,2vw,1.35rem)] tracking-[0.04em]'
              }`}
            >
              {t(UI.opening.tagline)}
            </p>
            <p
              className={`mt-1.5 font-medium text-[#F5F5F0]/80 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] ${
                lang === 'bn'
                  ? 'font-bn text-[13px] sm:text-[15px]'
                  : 'text-[11px] uppercase tracking-[0.18em] sm:text-[13px]'
              }`}
            >
              {t(UI.opening.subline)}
            </p>
          </div>

          {/* Signature centered red concentric drag dot on vertical hairline */}
          <div
            ref={openingScrubRef}
            className="absolute bottom-[calc(4rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 opacity-0 sm:bottom-[calc(2rem+env(safe-area-inset-bottom))]"
            style={reducedMotion ? { opacity: 1 } : undefined}
          >
            <DragScrubber
              scrub={scrub}
              isDragging={isDragging}
              variant="opening"
              tone="dark"
              label={t(UI.opening.clickDrag)}
              onStartDrag={beginDrag}
              onClickAdvance={advanceNext}
            />
          </div>

          {/* Discreet Skip Intro link while reveal plays */}
          {!introDone && (
            <button
              type="button"
              data-no-drag="true"
              onClick={() => {
                setReveal(1);
                setIntroDone(true);
                onEnterStory();
              }}
              className="pointer-events-auto fixed right-4 top-[max(1.25rem,env(safe-area-inset-top))] z-50 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0]/75 hover:text-[#F42A41] sm:bottom-16 sm:right-9 sm:top-auto sm:tracking-[0.22em]"
            >
              {t(UI.controls.skipIntro)} →
            </button>
          )}
        </div>
      )}

      {/* 8. STORY MODE (18 SEAMLESS INTERACTIVE BEATS) */}
      {!showOpening && (
        <>
          {/* Whisper-thin vertical left-edge story progress rail (18 beats in 6 chapters) */}
          <div
            data-no-drag="true"
            className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 sm:left-5 md:flex"
            aria-label="Story progress"
          >
            {CHAPTERS.map((ch) => {
              const chBeats = STORY_BEATS.filter((b) => b.chapterIndex === ch.index);
              const isChActive = ch.index === currentBeat.chapterIndex;
              return (
                <div key={ch.id} className="group relative flex flex-col items-center gap-1">
                  {chBeats.map((b) => {
                    const active = b.globalIndex === beatIndex;
                    const past = b.globalIndex < beatIndex;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          playTransition();
                          onSelectBeat(b.globalIndex);
                        }}
                        aria-label={`${t(ch.title)} · ${t(b.sublabel)}`}
                        data-cursor="OPEN"
                        className="flex h-3 w-4 items-center justify-center"
                      >
                        <span
                          className={`block transition-all duration-300 ${
                            active
                              ? 'h-3 w-[2.5px] bg-[#F42A41] shadow-[0_0_8px_rgba(244,42,65,0.85)]'
                              : past
                              ? isLight
                                ? 'h-2 w-[1.5px] bg-[#151614]/55'
                                : 'h-2 w-[1.5px] bg-[#F5F5F0]/50'
                              : isLight
                              ? 'h-1.5 w-[1px] bg-[#151614]/25 group-hover:bg-[#151614]/60'
                              : 'h-1.5 w-[1px] bg-white/25 group-hover:bg-white/60'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span
                    className={`pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.2em] opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
                      isChActive
                        ? 'text-[#F42A41]'
                        : isLight
                        ? 'text-[#151614]/75'
                        : 'text-[#F5F5F0]/80'
                    }`}
                  >
                    {lang === 'bn' ? ch.numberBn : ch.number} · {t(ch.title)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Brief Poetic Chapter Entry Flash (no hard black curtain!) */}
          {chapterFlash !== null && CHAPTERS[chapterFlash] && (
            <div
              key={chapterFlash}
              className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500"
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.34em] text-[#F42A41]">
                {lang === 'bn'
                  ? `অধ্যায় ${CHAPTERS[chapterFlash].numberBn}`
                  : `CHAPTER ${CHAPTERS[chapterFlash].number}`}
              </span>
              <p
                className={`mt-2 font-display-en text-3xl font-black uppercase tracking-[0.08em] sm:text-5xl ${
                  isLight ? 'text-[#151614]' : 'text-[#F5F5F0]'
                } drop-shadow-[0_4px_30px_rgba(0,0,0,0.45)]`}
              >
                {t(CHAPTERS[chapterFlash].title)}
              </p>
            </div>
          )}

          {/* World-Space Minimal Concentric Red Hotspot Dots (hover reveals clickable hairline title; flips left near right edge) */}
          {beatHotspots.map((hs) => {
            const flipLeft = hs.x > 58;
            return (
              <button
                key={hs.id}
                type="button"
                data-no-drag="true"
                data-cursor="VIEW"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  playChime(660, 'hotspot');
                  setSelectedHotspot(hs);
                }}
                aria-label={`${t(UI.controls.hotspotsLabel)}: ${t(hs.label)}`}
                style={{
                  left: `${hs.x}%`,
                  top: `${hs.y}%`,
                  transform: `translate(-50%, -50%) translate3d(${pointer.x * -6}px, ${pointer.y * -4}px, 0)`,
                }}
                className="group fixed z-[38] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
              >
                <span className="relative flex h-12 w-12 items-center justify-center">
                  <span className="target-ripple absolute h-10 w-10 rounded-full border border-[#F42A41]/60" />
                  <span className="absolute h-7 w-7 rounded-full border border-[#F42A41]/85 bg-[#F42A41]/15 transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#F42A41]/30" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#F42A41] shadow-[0_0_14px_rgba(244,42,65,1)]" />
                </span>

                {/* Hairline leader + clickable label revealed on hover/focus (positioned outside the 48x48 box so the dot stays dead-center!) */}
                <span
                  className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 items-center opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-visible:pointer-events-auto group-focus-visible:opacity-100 sm:flex ${
                    flipLeft ? 'right-full flex-row-reverse pr-0.5' : 'left-full pl-0.5'
                  }`}
                >
                  <span className="block h-px w-6 shrink-0 bg-[#F42A41]" />
                  <span
                    className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] whitespace-nowrap shadow-lg ${
                      isLight
                        ? 'bg-[#151614] text-[#F5F5F0]'
                        : 'border-b border-[#F42A41] bg-[#0c0d0c]/95 text-[#F5F5F0]'
                    }`}
                  >
                    {t(hs.label)}
                  </span>
                </span>
              </button>
            );
          })}

          {/* CHAPTER 05 CLIMAX: MONUMENTAL VICTORY TYPOGRAPHY */}
          {isVictoryClimax && (
            <div
              key="victory-climax"
              className="beat-text-in pointer-events-none fixed inset-x-0 top-[36.5dvh] z-30 flex flex-col items-center px-5 text-center sm:top-[45dvh] sm:px-6 lg:top-[47dvh]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F42A41] sm:text-base lg:text-lg drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
                {t(UI.victory.date)}
              </p>
              <h2
                className={`mt-1 text-[#F5F5F0] drop-shadow-[0_6px_32px_rgba(0,0,0,0.85)] ${
                  lang === 'bn'
                    ? 'font-bn text-[clamp(2.25rem,8vw,5.8rem)] font-bold leading-[1.12]'
                    : 'font-display-en text-[clamp(1.85rem,7.2vw,5.4rem)] font-black uppercase leading-none tracking-[0.06em] sm:whitespace-nowrap'
                }`}
              >
                {t(UI.victory.headline)}
              </h2>
              <p className="mt-2 hidden max-w-lg text-xs font-medium text-[#d7f5ea] sm:block sm:text-sm lg:text-base drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)]">
                {t(UI.victory.sub)}
              </p>
            </div>
          )}

          {/* CHAPTER 03 BEAT 1: VERIFIED 7 MARCH SPEECH QUOTE (bare editorial typography) */}
          {currentBeat.quoteLine && (
            <div
              key={`${currentBeat.id}-quote`}
              className="beat-text-in pointer-events-none fixed inset-x-5 top-[11dvh] z-30 mx-auto max-w-2xl text-center sm:inset-x-8 sm:top-[14.5dvh] lg:top-[17dvh]"
            >
              <p
                className={`${
                  lang === 'bn'
                    ? 'font-bn text-[15px] sm:text-xl lg:text-2xl'
                    : 'font-display-en text-[14px] sm:text-lg lg:text-xl italic'
                } font-semibold leading-relaxed text-[#F5F5F0] drop-shadow-[0_3px_22px_rgba(0,0,0,0.95)]`}
              >
                {t(currentBeat.quoteLine)}
              </p>
              {currentBeat.quoteAttribution && (
                <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#F42A41] sm:mt-2 sm:text-[10px] sm:tracking-[0.22em] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                  — {t(currentBeat.quoteAttribution)}
                </p>
              )}
            </div>
          )}

          {/* BARE FLOATING BOTTOM-LEFT CHAPTER TITLE + AUDIO RING + VOICE-OVER SUBTITLE (NO BOX!) */}
          <div
            key={currentBeat.id}
            data-no-drag="true"
            className="beat-text-in fixed bottom-[calc(4.4rem+env(safe-area-inset-bottom))] left-4 right-4 z-30 sm:bottom-[calc(5.2rem+env(safe-area-inset-bottom))] sm:left-9 sm:right-auto sm:max-w-[min(82vw,540px)] md:left-14 lg:bottom-20 lg:max-w-[min(38vw,440px)] xl:max-w-[500px]"
            style={{
              opacity: Math.max(0.12, 1 - Math.abs(scrub) * 1.1),
            }}
          >
            {/* Subtitle / Voice-over caption line */}
            <p
              className={`pointer-events-none max-w-[46ch] text-[12.5px] leading-[1.6] sm:text-[13.5px] lg:text-[14px] lg:leading-[1.65] ${
                isLight
                  ? 'font-medium text-[#151614]/90'
                  : 'text-[#F5F5F0]/90 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]'
              }`}
            >
              {t(currentBeat.caption)}
            </p>

            {/* Chapter Title + Circular Red Audio Play Button (Zendetta signature cluster) */}
            <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4 sm:justify-start sm:gap-4">
              <div className="min-w-0">
                <h2
                  className={`font-display-en text-lg font-black uppercase tracking-[0.06em] sm:text-2xl ${
                    isLight ? 'text-[#151614]' : 'text-[#F5F5F0]'
                  }`}
                >
                  {t(currentChapter.title)}
                </h2>
                <button
                  type="button"
                  onClick={() => setNotesOpen(true)}
                  data-cursor="OPEN"
                  className={`group mt-0.5 flex items-center gap-1.5 text-left text-[11px] font-medium leading-snug tracking-[0.04em] transition-colors ${
                    isLight
                      ? 'text-[#151614]/75 hover:text-[#F42A41]'
                      : 'text-[#F5F5F0]/75 hover:text-[#F42A41]'
                  }`}
                >
                  <span>{t(currentBeat.sublabel)}</span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#F42A41] transition-transform group-hover:translate-y-0.5" />
                </button>
              </div>

              {/* Minimal Red Circular Narration Button with SVG Progress Ring */}
              <button
                type="button"
                onClick={handleToggleBeatNarration}
                aria-label={isBeatNarrating ? t(UI.audio.stopNarration) : t(UI.audio.readAloud)}
                title={
                  hasBeatVoice
                    ? t(UI.audio.readAloud)
                    : lang === 'bn'
                    ? 'বাংলা ভয়েস শীঘ্রই যুক্ত হবে'
                    : 'Voice track pending'
                }
                data-cursor="OPEN"
                className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#F42A41] transition-all duration-200 hover:scale-110 ${
                  hasBeatVoice ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                }`}
              >
                <svg className="absolute inset-0 h-10 w-10 -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#F42A41"
                    strokeOpacity={hasBeatVoice ? '0.65' : '0.35'}
                    strokeWidth="1.25"
                  />
                  {isBeatNarrating && (
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#F42A41"
                      strokeWidth="2"
                      strokeDasharray={ringCirc}
                      strokeDashoffset={ringCirc * (1 - (narrationProgress || 0.25))}
                    />
                  )}
                </svg>
                {isBeatNarrating ? (
                  <Square className="h-3 w-3 fill-[#F42A41]" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" strokeWidth={2} />
                )}
              </button>
            </div>

            {narrationNotice && (
              <p
                role="status"
                className={`mt-2 text-[10px] tracking-[0.06em] ${
                  isLight ? 'text-[#b91c2e]' : 'text-[#F42A41]'
                }`}
              >
                {narrationNotice}
              </p>
            )}

            {/* Single Inline Underlined Special Action (only on its designated beat!) */}
            <div className="mt-3 flex flex-wrap items-center gap-5">
              {currentBeat.specialAction === 'timeline' && (
                <button
                  type="button"
                  onClick={() => setTimelineOpen(true)}
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 border-b border-[#F42A41] pb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0] hover:text-[#F42A41]"
                >
                  <span>{t(UI.controls.openTimeline)}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#F42A41]" />
                </button>
              )}

              {currentBeat.specialAction === 'sectors' && (
                <button
                  type="button"
                  onClick={() => setSectorMapOpen(true)}
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 border-b border-[#F42A41] pb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0] hover:text-[#F42A41]"
                >
                  <span>{t(UI.controls.openSectorMap)}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#F42A41]" />
                </button>
              )}

              {currentBeat.specialAction === 'lamp' && (
                <button
                  type="button"
                  onClick={handleLightLamp}
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 border-b border-amber-400 pb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200 hover:text-white"
                >
                  <Flame className="h-3 w-3 text-amber-400" />
                  <span>
                    {t(UI.controls.lightCandle)} ({n(lamps.length)})
                  </span>
                </button>
              )}

              {currentBeat.specialAction === 'compare' && (
                <button
                  type="button"
                  onClick={() => setCompareOpen(true)}
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 border-b border-[#F42A41] pb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0] hover:text-[#F42A41]"
                >
                  <span>{t(UI.controls.compareEras)}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#F42A41]" />
                </button>
              )}

              {/* Mobile & Tablet touch shortcut to open archival hotspot (no hover on touchscreens!) */}
              {beatHotspots.map((hs) => (
                <button
                  key={`${hs.id}-mob`}
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    playChime(660, 'hotspot');
                    setSelectedHotspot(hs);
                  }}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 border-b pb-0.5 text-[10px] font-bold uppercase tracking-[0.16em] lg:hidden ${
                    isLight
                      ? 'border-[#151614]/45 text-[#151614]'
                      : 'border-white/35 text-[#F5F5F0]/90'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F42A41]" />
                  <span>{t(hs.label)}</span>
                </button>
              ))}

              {/* Mobile & Tablet Closing Beat CTAs (replaces desktop white floating card on < lg) */}
              {isClosingLight && (
                <div className="mt-1 flex flex-wrap items-center gap-3 lg:hidden">
                  <button
                    type="button"
                    onClick={() => onNavigatePage('gallery')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#F42A41] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#d61e34]"
                  >
                    <span>{t(UI.closing.actionCta)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTributeOpen(true)}
                    className="inline-flex min-h-[38px] items-center border-b border-[#151614]/50 px-1 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#151614]/85 hover:border-[#F42A41] hover:text-[#F42A41]"
                  >
                    {lang === 'en' ? 'Read Closing Tribute' : 'সমাপনী শ্রদ্ধাঞ্জলি পড়ুন'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* CHAPTER 06 FINAL BEAT: SHARP WHITE FLOATING ACTION CARD ON BRIGHT WATERCOLOR (desktop / landscape tablet) */}
          {isClosingLight && (
            <div
              data-no-drag="true"
              className="beat-text-in fixed bottom-20 right-6 z-30 hidden w-[264px] bg-white p-5 text-[#151614] shadow-[0_24px_70px_rgba(21,22,20,0.16)] lg:block xl:right-10 xl:w-[320px] xl:p-7"
            >
              <p className="font-display-en text-xs font-black uppercase tracking-[0.16em] text-[#151614]">
                {t(UI.closing.actionHeading)}
              </p>
              <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#151614]/75 xl:text-[12px]">
                {t(UI.closing.actionBody)}
              </p>
              <button
                type="button"
                onClick={() => onNavigatePage('gallery')}
                data-cursor="OPEN"
                className="mt-4 w-full rounded-none bg-[#F42A41] px-4 py-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#d61e34] xl:mt-5 xl:px-5 xl:py-3 xl:text-[11px]"
              >
                {t(UI.closing.actionCta)}
              </button>
              <button
                type="button"
                onClick={() => setTributeOpen(true)}
                data-cursor="OPEN"
                className="mt-2.5 block w-full text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#151614]/65 hover:text-[#F42A41] xl:mt-3"
              >
                {lang === 'en' ? 'Read Closing Tribute' : 'সমাপনী শ্রদ্ধাঞ্জলি পড়ুন'}
              </button>
            </div>
          )}

          {/* SIGNATURE CENTER-BOTTOM RED DRAG-DOT SCRUBBER (desktop / wide landscape >= 1024px) */}
          <div className="pointer-events-none fixed bottom-2.5 left-1/2 z-30 hidden -translate-x-1/2 lg:block">
            <DragScrubber
              scrub={scrub}
              isDragging={isDragging}
              variant="story"
              tone={sceneTone}
              isLastBeat={isClosingLight}
              label={
                isClosingLight
                  ? lang === 'en'
                    ? 'Tribute'
                    : 'শ্রদ্ধাঞ্জলি'
                  : `${n(beatIndex + 1)}/${n(STORY_BEATS.length)} · ${t(UI.controls.dragNext)}`
              }
              onStartDrag={beginDrag}
              onClickAdvance={advanceNext}
            />
          </div>

          {/* Mobile & Tablet Portrait bottom-center touch Prev / Counter / Next bar (zero overlap!) */}
          <div
            data-no-drag="true"
            className={`fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] left-1/2 z-[45] flex -translate-x-1/2 items-center gap-1 sm:bottom-[max(1.3rem,env(safe-area-inset-bottom))] sm:gap-2 lg:hidden ${
              isLight ? 'text-[#151614]/80' : 'text-[#F5F5F0]/80'
            }`}
          >
            <button
              type="button"
              onClick={advancePrev}
              aria-label={t(UI.controls.prevChapter)}
              className="flex h-9 w-8 items-center justify-center transition-colors hover:text-[#F42A41]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={advanceNext}
              className="flex h-9 items-center gap-1.5 px-1.5 text-[10px] font-bold uppercase tracking-[0.2em] sm:text-[11px]"
            >
              <span className="h-2 w-2 rounded-full bg-[#F42A41] shadow-[0_0_8px_rgba(244,42,65,0.85)]" />
              <span>
                {isClosingLight
                  ? lang === 'en'
                    ? 'Tribute'
                    : 'শ্রদ্ধাঞ্জলি'
                  : `${n(beatIndex + 1)}/${n(STORY_BEATS.length)}`}
              </span>
            </button>
            <button
              type="button"
              onClick={advanceNext}
              aria-label={t(UI.controls.nextChapter)}
              className="flex h-9 w-8 items-center justify-center transition-colors hover:text-[#F42A41]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Whisper-quiet media integrity stamp (desktop only so it never crosses tablet scrubber) */}
          <div
            className={`pointer-events-none fixed bottom-16 right-6 z-20 hidden max-w-[260px] text-right text-[9px] uppercase tracking-[0.18em] lg:block xl:right-9 xl:max-w-none ${
              isClosingLight ? 'lg:bottom-[316px] xl:bottom-[348px] xl:right-10' : ''
            } ${isLight ? 'text-[#151614]/50' : 'text-[#F5F5F0]/45'}`}
          >
            <span>{t(currentBeat.mediaCredit)}</span>
          </div>
        </>
      )}
    </main>

      {/* 9. EXPANDABLE CHAPTER NOTES SLIDE-OVER (rendered outside <main> stacking context so it always sits above FloatingChrome!) */}
      {notesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(currentChapter.title)}
          data-no-drag="true"
          className="fixed inset-0 z-[82] flex justify-start bg-black/75 backdrop-blur-sm"
          onClick={() => setNotesOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-[min(94vw,480px)] flex-col justify-between overflow-y-auto border-r border-white/15 bg-[#111211] p-7 text-[#F5F5F0] sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#F42A41]">
                  {lang === 'bn'
                    ? `অধ্যায় ${currentChapter.numberBn} / ০৬`
                    : `CHAPTER ${currentChapter.number} / 06`}
                </span>
                <button
                  type="button"
                  onClick={() => setNotesOpen(false)}
                  className="text-[#A5A5A5] hover:text-white"
                  aria-label={t(UI.controls.close)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-6 font-display-en text-3xl font-black uppercase tracking-[0.04em]">
                {t(currentChapter.title)}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#A5A5A5]">
                {t(currentChapter.location)} · {t(currentChapter.period)}
              </p>

              <div className="mt-5 flex items-baseline gap-3 border-y border-white/10 py-4">
                <span className="font-display-en text-2xl font-black text-[#F42A41]">
                  {t(currentChapter.keyStat.value)}
                </span>
                <span className="text-xs text-[#A5A5A5]">{t(currentChapter.keyStat.label)}</span>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#F5F5F0]/90">
                {t(currentChapter.narrative)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                {t(currentChapter.secondaryNote)}
              </p>

              {currentChapter.quote && (
                <blockquote className="mt-6 border-l-2 border-[#F42A41] pl-4">
                  <p className="text-sm italic leading-relaxed text-[#F5F5F0]">
                    “{t(currentChapter.quote.text)}”
                  </p>
                  <footer className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[#F42A41]">
                    {t(currentChapter.quote.attribution)}
                  </footer>
                </blockquote>
              )}

              {/* Direct archival artifacts in this chapter */}
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A5A5A5]">
                  {lang === 'en' ? 'Archival Plates in Chapter' : 'এই অধ্যায়ের নিদর্শনসমূহ'}
                </p>
                <div className="mt-3 divide-y divide-white/10">
                  {currentChapter.hotspots.map((hs) => (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => {
                        setNotesOpen(false);
                        setSelectedHotspot(hs);
                      }}
                      className="flex w-full items-center justify-between py-2.5 text-left text-xs text-[#F5F5F0]/85 hover:text-[#F42A41]"
                    >
                      <span>
                        <span className="mr-2 font-mono text-[10px] text-[#F42A41]">{n(hs.code)}</span>
                        {t(hs.label)}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-4 text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
              {t(currentChapter.sceneCredit)}
            </div>
          </div>
        </div>
      )}

      {/* 10. CLOSING TRIBUTE MODAL (verbatim dedication) */}
      {tributeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'bn' ? 'সমাপনী শ্রদ্ধাঞ্জলি' : 'Closing Tribute'}
          data-no-drag="true"
          className="fixed inset-0 z-[85] flex items-center justify-center overflow-y-auto bg-[#090a09]/95 p-4 text-center text-[#F5F5F0] sm:p-6"
          onClick={() => setTributeOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto max-w-2xl border border-white/15 bg-[#111211] px-6 py-10 sm:px-14 sm:py-16"
          >
            <button
              type="button"
              onClick={() => setTributeOpen(false)}
              aria-label={t(UI.controls.close)}
              className="absolute right-5 top-5 text-[#A5A5A5] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-7 h-[2px] w-14 bg-[#F42A41]" />

            <p className="text-xl font-medium leading-relaxed text-[#F5F5F0] sm:text-2xl">
              {t(UI.closing.tribute)}
            </p>

            <div className="my-8 h-px w-full bg-white/10" />

            <p className="text-base font-semibold text-[#38b892]">
              {t(UI.closing.dayLine)}
            </p>
            <h3 className="mt-2 font-display-en text-xl font-black uppercase tracking-[0.12em] text-[#F5F5F0] sm:text-2xl">
              {t(UI.closing.projectLine)}
            </h3>
            <p className="mt-3 text-xs tracking-[0.06em] text-[#A5A5A5]">
              {t(UI.closing.coda)}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setTributeOpen(false);
                  onNavigatePage('gallery');
                }}
                className="rounded-none bg-[#F42A41] px-6 py-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0c0d0c] hover:bg-[#ff4257]"
              >
                {t(UI.nav.gallery)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTributeOpen(false);
                  onNavigatePage('story');
                }}
                className="rounded-none border border-white/25 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0] hover:border-[#F42A41] hover:text-[#F42A41]"
              >
                {t(UI.nav.story)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTributeOpen(false);
                  onReturnToOpening();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5A5A5] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t(UI.controls.replayIntro)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 11. ARCHIVAL ARTIFACT DRAWER & DOCUMENTARY MODALS */}
      <ArtifactDrawer hotspot={selectedHotspot} onClose={() => setSelectedHotspot(null)} />
      <TimelineDrawer
        open={timelineOpen}
        onClose={() => setTimelineOpen(false)}
        onJumpToChapter={(chIdx) => {
          setTimelineOpen(false);
          playTransition();
          onSelectBeat(firstBeatIndexForChapter(chIdx));
        }}
      />
      <SectorMapModal open={sectorMapOpen} onClose={() => setSectorMapOpen(false)} />
      <EraComparisonSlider open={compareOpen} onClose={() => setCompareOpen(false)} />
    </>
  );
};
