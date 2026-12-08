import React, { useEffect, useState } from 'react';
import { X, ExternalLink, ArrowRight } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/timeline';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';

interface TimelineDrawerProps {
  open: boolean;
  onClose: () => void;
  onJumpToChapter: (index: number) => void;
}

export const TimelineDrawer: React.FC<TimelineDrawerProps> = ({
  open,
  onClose,
  onJumpToChapter,
}) => {
  const { t, n } = useLanguage();
  const [selectedId, setSelectedId] = useState(TIMELINE_EVENTS[2].id); // 1952 default

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const active = TIMELINE_EVENTS.find((ev) => ev.id === selectedId) || TIMELINE_EVENTS[0];

  return (
    <div
      className="fixed inset-0 z-[85] bg-[#0c0d0c]/90 backdrop-blur-xl flex items-center justify-center p-2.5 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={t(UI.controls.openTimeline)}
      onClick={onClose}
      data-no-drag="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl rounded-none bg-[#111211] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[88dvh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-ink/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-bengalred">
              {t({ en: 'CHRONOLOGY · 1947 — 1982', bn: 'কালানুক্রমিক ইতিহাস · ১৯৪৭ — ১৯৮২' })}
            </p>
            <h3 className="text-lg sm:text-xl font-display font-semibold text-ink mt-0.5">
              {t(UI.controls.openTimeline)}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-ash hover:text-ink hover:bg-ink/10 transition-colors"
            aria-label={t(UI.controls.close)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal Year Scrubber */}
        <div className="px-6 py-5 border-b border-ink/10 overflow-x-auto no-scrollbar bg-[#0c0d0c]/50">
          <div className="relative flex items-center gap-3 min-w-max">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-mutedgreen/80 pointer-events-none" />
            {TIMELINE_EVENTS.map((ev) => {
              const isAct = ev.id === active.id;
              return (
                <button
                  key={ev.id}
                  onClick={() => setSelectedId(ev.id)}
                  className={`relative z-10 flex flex-col items-center px-3 py-2 rounded-none transition-all ${
                    isAct
                      ? 'bg-bengalred text-ink shadow-[0_0_24px_rgba(244,42,65,0.45)] scale-105'
                      : ev.highlight
                      ? 'bg-slateforest border border-bengalred/45 text-ink hover:border-bengalred'
                      : 'bg-[#151615] border border-ink/15 text-ash hover:text-ink hover:border-ink/35'
                  }`}
                >
                  <span className="text-xs font-mono font-semibold">{n(ev.year)}</span>
                  <span className="text-[9px] uppercase tracking-wider opacity-80 mt-0.5 max-w-[92px] truncate">
                    {t(ev.date).split(' ').slice(0, 2).join(' ')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Event Detail */}
        <div className="p-6 sm:p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-4">
            <span className="text-5xl sm:text-6xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-ink via-ink/80 to-bengalgreen/80">
              {active.year}
            </span>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-bengalred font-medium">
              {t(active.date)}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  onJumpToChapter(active.chapterIndex);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none bg-bengalgreen/25 border border-bengalgreen/60 text-xs text-ink hover:bg-bengalgreen transition-colors"
              >
                <span>
                  {t({
                    en: `Open Chapter 0${active.chapterIndex + 1}`,
                    bn: `অধ্যায় ০${n(active.chapterIndex + 1)}-এ যান`,
                  })}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <h4 className="text-2xl sm:text-3xl font-display font-semibold text-ink">
              {t(active.title)}
            </h4>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed">{t(active.summary)}</p>
            <div className="rounded-none bg-[#151615] border border-white/15 p-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-bengalgreen font-semibold mb-1">
                {t({ en: 'Historical Significance', bn: 'ঐতিহাসিক তাৎপর্য' })}
              </p>
              <p className="text-xs sm:text-sm text-ash leading-relaxed">{t(active.significance)}</p>
            </div>
            <a
              href={active.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-ink/80 hover:text-bengalred transition-colors underline underline-offset-4"
            >
              <span>
                {t(UI.controls.sourceLink)}: {t(active.sourceName)}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
