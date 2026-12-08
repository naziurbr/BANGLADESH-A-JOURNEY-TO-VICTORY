import React, { useState, useEffect, useCallback } from 'react';
import type { PageId, SceneTone } from './i18n/types';
import { CHAPTERS } from './data/chapters';
import { STORY_BEATS, firstBeatIndexForChapter } from './data/storyBeats';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { AudioProvider, useAudio } from './audio/AudioContext';
import { UI } from './i18n/ui';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import { FloatingChrome } from './components/FloatingChrome';
import { AudioPanel } from './components/AudioPanel';
import { ChapterMenuOverlay } from './components/ChapterMenuOverlay';
import { NavMenuOverlay } from './components/NavMenuOverlay';
import { CustomCursor } from './components/CustomCursor';
import { StoryExperience } from './scenes/StoryExperience';
import { AboutPage } from './pages/AboutPage';
import { StoryPage } from './pages/StoryPage';
import { GalleryPage } from './pages/GalleryPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { DirectoryPage } from './pages/DirectoryPage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'story',
  'gallery',
  'articles',
  'directory',
];

function parseHash(): { page: PageId; beatIndex?: number } {
  if (typeof window === 'undefined') return { page: 'home' };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') return { page: 'home' };
  if (raw.startsWith('beat-')) {
    const num = parseInt(raw.replace('beat-', ''), 10);
    if (!Number.isNaN(num) && num >= 1 && num <= STORY_BEATS.length) {
      return { page: 'home', beatIndex: num - 1 };
    }
  }
  if (raw.startsWith('chapter-')) {
    const num = parseInt(raw.replace('chapter-', ''), 10);
    if (!Number.isNaN(num) && num >= 1 && num <= CHAPTERS.length) {
      return { page: 'home', beatIndex: firstBeatIndexForChapter(num - 1) };
    }
  }
  if (VALID_PAGES.includes(raw as PageId)) {
    return { page: raw as PageId };
  }
  return { page: 'home' };
}

const ExperienceShell: React.FC = () => {
  const { t } = useLanguage();
  const { setMood, playTransition, stopNarration } = useAudio();
  const reducedMotion = useReducedMotion();

  const initial = parseHash();
  const [activePage, setActivePage] = useState<PageId>(initial.page);
  const [beatIndex, setBeatIndex] = useState<number>(initial.beatIndex ?? 0);
  const [showOpening, setShowOpening] = useState<boolean>(
    initial.page === 'home' && initial.beatIndex === undefined
  );
  const [sceneTone, setSceneTone] = useState<SceneTone>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);

  const activeBeat = STORY_BEATS[beatIndex] || STORY_BEATS[0];

  // Smooth Lenis scrolling on editorial supporting pages
  useLenis(activePage !== 'home', reducedMotion);

  // Sync audio ambient file / procedural synth mood with current scene
  useEffect(() => {
    if (activePage === 'home' && showOpening) {
      setMood('opening', 'opening');
    } else if (activePage === 'home') {
      setMood(activeBeat.particleMood, activeBeat.ambientKey);
    } else {
      setMood('dawn', 'ch06');
    }
  }, [activePage, showOpening, activeBeat.particleMood, activeBeat.ambientKey, setMood]);

  // Listen to hash changes (browser back/forward or direct links)
  useEffect(() => {
    const onHash = () => {
      const parsed = parseHash();
      setMenuOpen(false);
      setChaptersOpen(false);
      setActivePage(parsed.page);
      if (parsed.beatIndex !== undefined) {
        setBeatIndex(parsed.beatIndex);
        setShowOpening(false);
      } else if (parsed.page === 'home') {
        setShowOpening(true);
      } else {
        setShowOpening(false);
      }
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handleSelectBeat = useCallback((nextBeat: number) => {
    const clamped = Math.max(0, Math.min(STORY_BEATS.length - 1, nextBeat));
    setActivePage('home');
    setShowOpening(false);
    setBeatIndex(clamped);
    window.history.replaceState(null, '', `#beat-${clamped + 1}`);
  }, []);

  const handleJumpToChapter = useCallback(
    (chIdx: number) => {
      playTransition();
      handleSelectBeat(firstBeatIndexForChapter(chIdx));
    },
    [playTransition, handleSelectBeat]
  );

  const handleEnterStory = useCallback(() => {
    setShowOpening(false);
    setBeatIndex(0);
    window.history.replaceState(null, '', '#beat-1');
  }, []);

  const handleReplayIntro = useCallback(() => {
    stopNarration();
    setActivePage('home');
    setBeatIndex(0);
    setShowOpening(true);
    setSceneTone('dark');
    window.history.replaceState(null, '', '#home');
  }, [stopNarration]);

  const handleNavigate = useCallback(
    (page: PageId) => {
      stopNarration();
      if (page === activePage) {
        if (page === 'home') handleReplayIntro();
        return;
      }
      playTransition();
      setActivePage(page);
      if (page === 'home') {
        setShowOpening(false);
        window.history.pushState(null, '', `#beat-${beatIndex + 1}`);
      } else {
        setShowOpening(false);
        setSceneTone('dark');
        window.history.pushState(null, '', `#${page}`);
        window.scrollTo({ top: 0 });
      }
    },
    [activePage, beatIndex, playTransition, stopNarration, handleReplayIntro]
  );

  const renderSupportingPage = () => {
    switch (activePage) {
      case 'about':
        return <AboutPage onNavigate={handleNavigate} onEnterChapter={handleJumpToChapter} />;
      case 'story':
        return (
          <StoryPage
            onNavigate={handleNavigate}
            onEnterChapter={handleJumpToChapter}
            reducedMotion={reducedMotion}
          />
        );
      case 'gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case 'articles':
        return <ArticlesPage onNavigate={handleNavigate} />;
      case 'directory':
        return <DirectoryPage onNavigate={handleNavigate} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0b0c0b] text-[#F5F5F0]">
      {/* Accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-[#F42A41] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#0c0d0c]"
      >
        {t(UI.a11y.skipToContent)}
      </a>

      {/* Subtle analog grain over editorial pages (Home canvas renders grain inside GLSL!) */}
      {!reducedMotion && activePage !== 'home' && <div className="film-grain" aria-hidden="true" />}

      {/* Custom Desktop Contextual Cursor */}
      <CustomCursor disabled={reducedMotion} />

      {/* Razor-Minimal Persistent Corner Chrome */}
      <FloatingChrome
        activePage={activePage}
        showOpening={showOpening}
        sceneTone={sceneTone}
        onNavigate={handleNavigate}
        onReplayOpening={handleReplayIntro}
        onOpenMenu={() => {
          setChaptersOpen(false);
          setMenuOpen(true);
        }}
        onOpenChapters={() => {
          setMenuOpen(false);
          setChaptersOpen(true);
        }}
      />

      {/* Drop-In Audio & Narration Control Drawer */}
      <AudioPanel
        currentBeat={activePage === 'home' ? activeBeat : null}
        isOnOpening={activePage === 'home' && showOpening}
      />

      {/* Active Route */}
      {activePage === 'home' ? (
        <StoryExperience
          showOpening={showOpening}
          beatIndex={beatIndex}
          reducedMotion={reducedMotion}
          overlayBlocked={menuOpen || chaptersOpen}
          onEnterStory={handleEnterStory}
          onSelectBeat={handleSelectBeat}
          onReturnToOpening={handleReplayIntro}
          onNavigatePage={handleNavigate}
          onToneChange={setSceneTone}
        />
      ) : (
        <div id="main-content" className="charcoal-paper min-h-screen">
          {renderSupportingPage()}
        </div>
      )}

      {/* Full-Screen Chapters Overlay */}
      <ChapterMenuOverlay
        open={chaptersOpen}
        activeChapterIndex={activeBeat.chapterIndex}
        activeBeatIndex={beatIndex}
        onSelectBeat={(idx) => {
          playTransition();
          handleSelectBeat(idx);
        }}
        onClose={() => setChaptersOpen(false)}
      />

      {/* Full-Screen Editorial Navigation Menu Overlay (no Contact page!) */}
      <NavMenuOverlay
        open={menuOpen}
        activePage={activePage}
        onNavigate={handleNavigate}
        onReplayIntro={handleReplayIntro}
        onClose={() => setMenuOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AudioProvider>
        <ExperienceShell />
      </AudioProvider>
    </LanguageProvider>
  );
};

export default App;
