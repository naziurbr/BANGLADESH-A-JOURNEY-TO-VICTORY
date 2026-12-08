import React, { useEffect } from 'react';
import { X, ArrowUpRight, MapPin, Calendar } from 'lucide-react';
import type { HotspotItem } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';

interface ArtifactDrawerProps {
  hotspot: HotspotItem | null;
  onClose: () => void;
}

export const ArtifactDrawer: React.FC<ArtifactDrawerProps> = ({ hotspot, onClose }) => {
  const { t, n } = useLanguage();

  useEffect(() => {
    if (!hotspot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hotspot, onClose]);

  if (!hotspot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(hotspot.label)}
      data-no-drag="true"
      onClick={onClose}
      className="fixed inset-0 z-[82] flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-[min(95vw,520px)] flex-col overflow-y-auto border-l border-[#F42A41]/50 bg-[#111211] text-[#F5F5F0] shadow-2xl"
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#111211]/95 px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#F42A41]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#F42A41]">
              {n(hotspot.code)} ·{' '}
              {hotspot.imageType === 'archival'
                ? t(UI.controls.archivalBadge)
                : t(UI.controls.illustrationBadge)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI.controls.close)}
            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5A5A5] hover:text-white"
          >
            <span>{t(UI.controls.close)}</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Frameless Archival Plate */}
        <figure className="relative bg-black">
          <img
            src={hotspot.image}
            alt={t(hotspot.imageAlt)}
            className="max-h-[320px] w-full object-cover"
          />
          <figcaption className="border-b border-white/10 bg-[#0b0c0b] px-6 py-2.5 text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5] sm:px-8">
            {t(hotspot.credit)}
          </figcaption>
        </figure>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <h3 className="font-display-en text-2xl font-black uppercase tracking-[0.04em] text-[#F5F5F0] sm:text-3xl">
              {t(hotspot.label)}
            </h3>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-[#A5A5A5]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#F42A41]" />
                {t(hotspot.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#F42A41]" />
                {t(hotspot.location)}
              </span>
            </div>

            <div className="my-5 h-[2px] w-12 bg-[#F42A41]" />

            <p className="text-sm font-medium leading-relaxed text-[#F5F5F0]">
              {t(hotspot.summary)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">{t(hotspot.details)}</p>

            {/* Key Verified Fact */}
            <div className="mt-6 border-l-2 border-[#38b892] bg-white/[0.03] px-4 py-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#38b892]">
                {t({ en: 'KEY RECORD', bn: 'মূল তথ্য' })}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#F5F5F0]/90">
                {t(hotspot.factHighlight)}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/15 pt-5">
            <a
              href={hotspot.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F42A41] hover:text-white"
            >
              <span>
                {t(UI.controls.sourceLink)} — {t(hotspot.sourceName)}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
