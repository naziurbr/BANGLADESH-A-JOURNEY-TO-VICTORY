import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import type { PageId, SceneTone } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { useAudio } from '../audio/AudioContext';
import { UI } from '../i18n/ui';

interface FloatingChromeProps {
  activePage: PageId;
  showOpening: boolean;
  sceneTone: SceneTone;
  onNavigate: (page: PageId) => void;
  onReplayOpening: () => void;
  onOpenMenu: () => void;
  onOpenChapters: () => void;
}

export const FloatingChrome: React.FC<FloatingChromeProps> = ({
  activePage,
  showOpening,
  sceneTone,
  onNavigate,
  onReplayOpening,
  onOpenMenu,
  onOpenChapters,
}) => {
  const { lang, setLang, t } = useLanguage();
  const { enabled, toggleSound, panelOpen, setPanelOpen } = useAudio();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  const isHome = activePage === 'home';
  const isLight = isHome && !showOpening && sceneTone === 'light';

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const inkClass = isLight
    ? 'text-[#151614] hover:text-[#F42A41]'
    : 'text-[#F5F5F0]/90 hover:text-white';
  const inkMuted = isLight
    ? 'text-[#151614]/70 hover:text-[#151614]'
    : 'text-[#F5F5F0]/70 hover:text-white';
  const barColor = isLight ? 'bg-[#151614]' : 'bg-[#F5F5F0]';

  return (
    <>
      {/* TOP PERIMETER BAR — bare typography, zero pills */}
      <header
        data-no-drag="true"
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-9 sm:pb-6 sm:pt-[max(1.5rem,env(safe-area-inset-top))] transition-colors duration-500 ${
          !isHome
            ? 'bg-gradient-to-b from-[#111211] via-[#111211]/85 to-transparent'
            : isLight
            ? 'bg-gradient-to-b from-[#f4f0e8]/75 to-transparent'
            : 'bg-gradient-to-b from-black/50 to-transparent'
        }`}
      >
        {/* Top-Left Cluster: HOME · ENG · SOUND */}
        <div className="flex items-center gap-3 sm:gap-6 md:gap-7">
          <button
            type="button"
            onClick={() => {
              if (isHome && !showOpening) {
                onReplayOpening();
              } else {
                onNavigate('home');
              }
            }}
            data-cursor="OPEN"
            className={`min-h-[36px] inline-flex items-center text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] whitespace-nowrap transition-colors ${inkClass}`}
          >
            {t(UI.nav.home)}
          </button>

          {/* Language Dropdown (EN | বাংলা) */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-expanded={langOpen}
              aria-label={t(UI.a11y.switchLanguage)}
              data-cursor="OPEN"
              className={`min-h-[36px] flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] whitespace-nowrap transition-colors ${inkClass}`}
            >
              <Globe className="h-3.5 w-3.5 opacity-80" strokeWidth={1.75} />
              <span className={lang === 'bn' ? 'font-bn text-[12px] normal-case tracking-normal' : ''}>
                {lang === 'en' ? 'ENG' : 'বাংলা'}
              </span>
              <ChevronDown
                className={`h-3 w-3 text-[#F42A41] transition-transform duration-200 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langOpen && (
              <div
                className={`absolute left-0 top-full mt-3 min-w-[132px] border py-1.5 shadow-2xl ${
                  isLight
                    ? 'border-[#151614]/15 bg-[#f7f4ed] text-[#151614]'
                    : 'border-white/15 bg-[#111211]/95 text-[#F5F5F0]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setLang('en');
                    setLangOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    lang === 'en' ? 'text-[#F42A41]' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <span>English</span>
                  {lang === 'en' && <span className="h-1.5 w-1.5 rounded-full bg-[#F42A41]" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLang('bn');
                    setLangOpen(false);
                  }}
                  className={`font-bn flex w-full items-center justify-between px-3.5 py-2 text-left text-[13px] transition-colors ${
                    lang === 'bn' ? 'text-[#F42A41]' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <span>বাংলা</span>
                  {lang === 'bn' && <span className="h-1.5 w-1.5 rounded-full bg-[#F42A41]" />}
                </button>
              </div>
            )}
          </div>

          {/* Minimal 3-bar Equalizer + Sound Toggle + subtle volume caret */}
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={enabled}
              aria-label={t(UI.a11y.toggleAudio)}
              data-cursor="OPEN"
              className={`min-h-[36px] min-w-[32px] flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors ${inkMuted}`}
            >
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                <span
                  className={`w-[1.5px] ${enabled ? 'eq-bar-1 bg-[#F42A41] h-full' : `${barColor} h-[45%] opacity-60`}`}
                />
                <span
                  className={`w-[1.5px] ${enabled ? 'eq-bar-2 bg-[#F42A41] h-full' : `${barColor} h-[85%] opacity-60`}`}
                />
                <span
                  className={`w-[1.5px] ${enabled ? 'eq-bar-3 bg-[#F42A41] h-full' : `${barColor} h-[35%] opacity-60`}`}
                />
              </span>
              <span className="hidden md:inline">
                {enabled ? t(UI.controls.soundOn) : t(UI.controls.soundOff)}
              </span>
            </button>

            <button
              type="button"
              data-audio-trigger="true"
              onClick={() => setPanelOpen(!panelOpen)}
              aria-label={lang === 'en' ? 'Volume & transcript' : 'শব্দমাত্রা ও লিখিত রূপ'}
              aria-expanded={panelOpen}
              data-cursor="OPEN"
              className={`min-h-[36px] min-w-[28px] inline-flex items-center justify-center transition-colors ${inkMuted}`}
            >
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-200 ${
                  panelOpen ? 'rotate-180 text-[#F42A41]' : 'opacity-65'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Top-Right: Clean minimal date mark on Home, Chapters + Menu on supporting pages */}
        <div className="flex items-center gap-5">
          {isHome ? (
            <span
              className={`hidden sm:inline-block text-[10px] font-bold uppercase tracking-[0.24em] ${
                isLight ? 'text-[#151614]/65' : 'text-[#F5F5F0]/65'
              } ${lang === 'bn' ? 'font-bn text-[12px] normal-case tracking-wide' : ''}`}
            >
              {t(UI.brand.date)}
            </span>
          ) : (
            <>
              <button
                type="button"
                onClick={onOpenChapters}
                data-cursor="OPEN"
                className="hidden sm:inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0]/80 hover:text-white transition-colors"
              >
                {t(UI.controls.chapters)}
              </button>

              <button
                type="button"
                onClick={onOpenMenu}
                aria-label={t(UI.a11y.openMenu)}
                data-cursor="OPEN"
                className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0]/90 hover:text-white transition-colors"
              >
                <span className="hidden sm:inline">{t(UI.controls.menu)}</span>
                <span className="flex flex-col gap-[3.5px]" aria-hidden="true">
                  <span className="h-[1.5px] w-4 bg-[#F5F5F0]" />
                  <span className="h-[1.5px] w-4 bg-[#F5F5F0]" />
                  <span className="h-[1.5px] w-3 bg-[#F5F5F0]" />
                </span>
              </button>
            </>
          )}
        </div>
      </header>

      {/* BOTTOM PERIMETER CORNERS (Home / Interactive Film ONLY) — razor bare CHAPTERS & MENU */}
      {isHome && (
        <div
          data-no-drag="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-end justify-between px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-9 sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <button
            type="button"
            onClick={onOpenChapters}
            aria-label={t(UI.a11y.openChapters)}
            data-cursor="OPEN"
            className={`pointer-events-auto group min-h-[38px] flex flex-col items-start justify-end gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] transition-colors ${inkClass}`}
          >
            <span>{t(UI.controls.chapters)}</span>
            <span className="block h-[2px] w-7 bg-[#F42A41] transition-all duration-300 group-hover:w-12" />
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={t(UI.a11y.openMenu)}
            data-cursor="OPEN"
            className={`pointer-events-auto group min-h-[38px] flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] transition-colors ${inkClass}`}
          >
            <span>{t(UI.controls.menu)}</span>
            <span className="flex flex-col items-end gap-[3.5px]" aria-hidden="true">
              <span className={`h-[1.5px] w-4 transition-all duration-200 ${barColor} group-hover:bg-[#F42A41]`} />
              <span className={`h-[1.5px] w-4 transition-all duration-200 ${barColor}`} />
              <span className={`h-[1.5px] w-2.5 transition-all duration-200 ${barColor} group-hover:w-4 group-hover:bg-[#F42A41]`} />
            </span>
          </button>
        </div>
      )}
    </>
  );
};
