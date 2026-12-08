import React, { useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';
import type { PageId } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';

interface NavMenuOverlayProps {
  open: boolean;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onReplayIntro: () => void;
  onClose: () => void;
}

const MENU_PAGES: PageId[] = [
  'home',
  'about',
  'story',
  'gallery',
  'articles',
  'directory',
];

export const NavMenuOverlay: React.FC<NavMenuOverlayProps> = ({
  open,
  activePage,
  onNavigate,
  onReplayIntro,
  onClose,
}) => {
  const { lang, setLang, t, n } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(UI.controls.menu)}
      data-no-drag="true"
      className="fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto charcoal-paper text-[#F5F5F0]"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#111211]/95 px-5 pb-4 pt-[max(1.1rem,env(safe-area-inset-top))] backdrop-blur-md sm:px-10 sm:py-6 lg:static lg:border-b-0 lg:bg-transparent lg:py-8 lg:backdrop-blur-none">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-4 w-6 items-center justify-center bg-[#006A4E]" aria-hidden="true">
            <span className="h-2.5 w-2.5 -translate-x-[1px] rounded-full bg-[#F42A41]" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#F5F5F0]/90">
            {t(UI.brand.short)}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          data-cursor="OPEN"
          className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5F5F0]/80 hover:text-[#F42A41]"
        >
          <span>{t(UI.controls.close)}</span>
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Editorial Navigation List */}
      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-12 px-6 py-6 sm:px-10 lg:grid-cols-12">
        <nav className="lg:col-span-8" aria-label="Primary Navigation">
          <ul className="divide-y divide-white/10">
            {MENU_PAGES.map((pageId, idx) => {
              const isActive = activePage === pageId;
              return (
                <li key={pageId}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(pageId);
                      onClose();
                    }}
                    data-cursor="OPEN"
                    className="group flex w-full items-baseline justify-between gap-4 py-3.5 text-left transition-colors sm:py-4"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-[11px] text-[#F42A41]/80">
                        {n(`0${idx + 1}`)}/
                      </span>
                      <span
                        className={`font-display-en text-2xl font-extrabold uppercase tracking-[0.04em] transition-colors sm:text-4xl ${
                          isActive
                            ? 'text-[#F42A41]'
                            : 'text-[#F5F5F0] group-hover:text-[#F42A41]'
                        }`}
                      >
                        {t(UI.nav[pageId])}
                      </span>
                    </div>
                    <span className="hidden max-w-[260px] text-right text-[11px] text-[#A5A5A5] sm:inline">
                      {t(UI.navDescriptions[pageId])}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Side Tribute & Controls */}
        <div className="space-y-8 border-t border-white/15 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F42A41]">
              {t(UI.closing.dayLine)}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#F5F5F0]">
              {t(UI.closing.tribute)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onReplayIntro();
                onClose();
              }}
              data-cursor="OPEN"
              className="flex items-center gap-2 border border-white/25 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0] hover:border-[#F42A41] hover:text-[#F42A41]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t(UI.controls.replayIntro)}</span>
            </button>

            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={lang === 'en' ? 'text-[#F42A41] underline underline-offset-4' : 'text-[#A5A5A5] hover:text-white'}
              >
                EN
              </button>
              <span className="text-white/25">/</span>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`font-bn ${lang === 'bn' ? 'text-[#F42A41] underline underline-offset-4' : 'text-[#A5A5A5] hover:text-white'}`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Attribution Line */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-[#A5A5A5] sm:px-10">
        <span>{t(UI.closing.projectLine)}</span>
        <span>{t(UI.closing.coda)}</span>
      </div>
    </div>
  );
};
