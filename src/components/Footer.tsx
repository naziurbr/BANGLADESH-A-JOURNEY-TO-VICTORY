import React from 'react';
import type { PageId } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_PAGES: PageId[] = [
  'home',
  'about',
  'story',
  'gallery',
  'articles',
  'directory',
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/15 bg-[#0b0c0b] px-6 py-16 text-[#F5F5F0] sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <div className="h-[2px] w-12 bg-[#F42A41]" />
          <p className="mt-6 text-xl font-medium leading-relaxed text-[#F5F5F0] sm:text-2xl">
            {t(UI.closing.tribute)}
          </p>
          <p className="mt-6 text-sm font-semibold tracking-[0.06em] text-[#38b892]">
            {t(UI.closing.dayLine)}
          </p>
          <p className="mt-1 font-display-en text-lg font-extrabold uppercase tracking-[0.14em] text-[#F5F5F0]">
            {t(UI.closing.projectLine)}
          </p>
          <p className="mt-3 text-xs tracking-[0.06em] text-[#A5A5A5]">
            {t(UI.closing.coda)}
          </p>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label={t(UI.controls.menu)}>
            {FOOTER_PAGES.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => onNavigate(page)}
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A5A5A5] transition-colors hover:text-[#F42A41]"
              >
                {t(UI.nav[page])}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.16em] text-[#A5A5A5]/70">
            <span className="uppercase">{t(UI.closing.footerLocation)}</span>
            <span className="text-white/20" aria-hidden="true">·</span>
            <span className="text-[#F5F5F0]/75">{t(UI.closing.createdBy)}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
