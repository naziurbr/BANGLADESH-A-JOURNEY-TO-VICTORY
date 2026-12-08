import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { STORY_BEATS, firstBeatIndexForChapter } from '../data/storyBeats';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';

interface ChapterMenuOverlayProps {
  open: boolean;
  activeChapterIndex: number;
  activeBeatIndex: number;
  onSelectBeat: (beatIndex: number) => void;
  onClose: () => void;
}

const CHAPTER_THUMBS = [
  '/images/scenes/opening-river-paint.jpg',
  '/images/scenes/ch02-awakening.jpg',
  '/images/scenes/ch03-racecourse-paint.jpg',
  '/images/scenes/ch04-memory-rain.jpg',
  '/images/scenes/ch05-victory.jpg',
  '/images/scenes/ch06-legacy-light.jpg',
];

export const ChapterMenuOverlay: React.FC<ChapterMenuOverlayProps> = ({
  open,
  activeChapterIndex,
  activeBeatIndex,
  onSelectBeat,
  onClose,
}) => {
  const { lang, t } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState<number>(activeChapterIndex);

  useEffect(() => {
    setHoveredIdx(activeChapterIndex);
  }, [activeChapterIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const previewChapter = CHAPTERS[hoveredIdx] || CHAPTERS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(UI.controls.chapters)}
      data-no-drag="true"
      className="fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto bg-[#0c0d0c]/95 charcoal-paper text-[#F5F5F0]"
    >
      {/* Ambient desaturated preview backdrop responding to hovered chapter */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-20 transition-all duration-700">
        <img
          key={hoveredIdx}
          src={CHAPTER_THUMBS[hoveredIdx] || previewChapter.sceneImage}
          alt=""
          className="h-full w-full object-cover scale-105 filter grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0d0c] via-[#0c0d0c]/85 to-[#0c0d0c]/60" />
      </div>

      {/* Top Bar (sticky on mobile/tablet so Close is always accessible while scrolling) */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0c0d0c]/95 px-5 pb-4 pt-[max(1.1rem,env(safe-area-inset-top))] backdrop-blur-md sm:px-10 sm:py-6 lg:static lg:border-b-0 lg:bg-transparent lg:py-8 lg:backdrop-blur-none">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#F42A41]">
            {lang === 'en' ? 'SIX CHAPTERS · 18 SCENES' : 'ছয়টি অধ্যায় · ১৮টি দৃশ্য'}
          </span>
          <h2 className="mt-1 font-display-en text-2xl font-extrabold uppercase tracking-[0.06em] sm:text-3xl">
            <span className="brush-underline">{t(UI.controls.chapters)}</span>
          </h2>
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

      {/* Main Split: Horizontal Editorial Chapter Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 px-6 py-6 sm:px-10 flex flex-col justify-center">
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((ch) => {
            const isActive = ch.index === activeChapterIndex;
            const beats = STORY_BEATS.filter((b) => b.chapterIndex === ch.index);
            return (
              <div
                key={ch.id}
                onMouseEnter={() => setHoveredIdx(ch.index)}
                className={`group relative border-t pt-4 transition-colors duration-300 ${
                  isActive ? 'border-[#F42A41]' : 'border-white/15 hover:border-[#F42A41]/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectBeat(firstBeatIndexForChapter(ch.index));
                    onClose();
                  }}
                  data-cursor="OPEN"
                  className="block w-full text-left"
                >
                  {/* Sharp frameless artwork thumbnail */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/60">
                    <img
                      src={CHAPTER_THUMBS[ch.index] || ch.sceneImage}
                      alt={t(ch.title)}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        ch.index === 5 ? '' : 'archival-plate'
                      }`}
                    />
                    <span className="absolute left-3 top-3 bg-[#0c0d0c]/85 px-2 py-0.5 text-[10px] font-bold tracking-[0.22em] text-[#F42A41]">
                      {lang === 'bn' ? ch.numberBn : ch.number}
                    </span>
                    {isActive && (
                      <span className="absolute right-3 top-3 flex items-center gap-1.5 bg-[#F42A41] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#0c0d0c]">
                        {lang === 'en' ? 'NOW' : 'চলমান'}
                      </span>
                    )}
                  </div>

                  {/* Metadata */}
                  <div className="mt-3.5 flex items-baseline justify-between gap-2">
                    <h3 className="font-display-en text-lg font-extrabold uppercase tracking-[0.04em] text-[#F5F5F0] group-hover:text-[#F42A41] transition-colors">
                      {t(ch.title)}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A5A5A5] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F42A41]" />
                  </div>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                    {t(ch.location)} · {t(ch.period)}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#F5F5F0]/70">
                    {t(ch.shortDesc)}
                  </p>
                </button>

                {/* Direct 3-beat jump ticks */}
                <div className="mt-3 flex items-center gap-2">
                  {beats.map((b) => {
                    const current = b.globalIndex === activeBeatIndex;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          onSelectBeat(b.globalIndex);
                          onClose();
                        }}
                        className={`h-[3px] flex-1 transition-colors ${
                          current
                            ? 'bg-[#F42A41]'
                            : b.globalIndex < activeBeatIndex
                            ? 'bg-[#F5F5F0]/55 hover:bg-[#F42A41]'
                            : 'bg-white/15 hover:bg-white/45'
                        }`}
                        title={t(b.sublabel)}
                        aria-label={`${t(ch.title)} — ${t(b.sublabel)}`}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Meta */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-[10px] uppercase tracking-[0.22em] text-[#A5A5A5] sm:px-10">
        <span>{t(UI.brand.date)} — {t(UI.brand.short)}</span>
        <span>{t(UI.controls.keyboardHint)}</span>
      </div>
    </div>
  );
};
