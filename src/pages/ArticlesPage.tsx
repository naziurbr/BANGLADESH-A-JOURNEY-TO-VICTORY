import React, { useState, useEffect } from 'react';
import { Clock, ArrowUpRight, X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { ARTICLES, type ArticleItem } from '../data/articles';
import type { PageId } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';
import { Footer } from '../components/Footer';

interface ArticlesPageProps {
  onNavigate: (page: PageId) => void;
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeArticle]);

  return (
    <div className="min-h-screen bg-transparent text-ink">
      <section className="pt-32 pb-12 sm:pt-40 px-6 sm:px-10 max-w-6xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.3em] text-bengalred font-medium">
          {t({ en: 'EDUCATIONAL ESSAYS & RESEARCH', bn: 'শিক্ষামূলক প্রবন্ধ ও ঐতিহাসিক বিশ্লেষণ' })}
        </p>
        <h1 className="mt-4 font-display font-light text-4xl sm:text-5xl md:text-6xl tracking-tight text-ink">
          {t(UI.nav.articles)}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-ash max-w-2xl leading-relaxed">
          {t({
            en: 'Concise, source-cited historical essays examining the cultural, political, strategic, and humanitarian milestones of Bangladesh’s road to liberation.',
            bn: 'বাংলাদেশের স্বাধীনতার সাংস্কৃতিক, রাজনৈতিক, সামরিক ও মানবিক অধ্যায়গুলো নিয়ে নির্ভরযোগ্য তথ্যসূত্রসমৃদ্ধ প্রবন্ধমালা।',
          })}
        </p>
      </section>

      {/* Featured Lead Article */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 pb-24 space-y-10">
        {ARTICLES[0] && (
          <button
            onClick={() => setActiveArticle(ARTICLES[4])}
            data-cursor="OPEN"
            className="group w-full text-left grid grid-cols-1 lg:grid-cols-12 rounded-none overflow-hidden bg-white/[0.03] border border-white/15 hover:border-bengalred/70 transition-all"
          >
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-transparent">
              <img
                src={ARTICLES[4].heroImage}
                alt={t(ARTICLES[4].title)}
                className="w-full h-full object-cover archival-photo group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-bengalred font-semibold">{t(ARTICLES[4].tag)}</span>
                  <span className="text-ash/60">·</span>
                  <span className="text-ash inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {t(ARTICLES[4].readTime)}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl sm:text-3xl font-display font-semibold text-ink leading-tight group-hover:text-white">
                  {t(ARTICLES[4].title)}
                </h2>
                <p className="mt-3 text-sm text-ash leading-relaxed">{t(ARTICLES[4].excerpt)}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink group-hover:text-bengalred transition-colors">
                <span>{t({ en: 'Read Essay', bn: 'সম্পূর্ণ পড়ুন' })}</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </button>
        )}

        {/* Remaining Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARTICLES.slice(0, 4).map((art) => (
            <button
              key={art.id}
              onClick={() => setActiveArticle(art)}
              data-cursor="OPEN"
              className="group text-left rounded-none overflow-hidden bg-white/[0.02] border border-ink/10 hover:border-bengalgreen transition-all flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden bg-transparent">
                <img
                  src={art.heroImage}
                  alt={t(art.title)}
                  loading="lazy"
                  className="w-full h-full object-cover archival-photo group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-bengalgreen font-semibold">{t(art.tag)}</span>
                    <span className="text-ash inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {t(art.readTime)}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-display font-semibold text-ink group-hover:text-white leading-snug">
                    {t(art.title)}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-ash leading-relaxed line-clamp-3">
                    {t(art.excerpt)}
                  </p>
                </div>
                <div className="pt-3 border-t border-ink/10 flex items-center justify-between text-[11px] text-ink/80">
                  <span className="text-ash font-mono">{t(art.date)}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-bengalred transition-colors">
                    {t({ en: 'Read', bn: 'পড়ুন' })} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[88] bg-[#0c0d0c]/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t(activeArticle.title)}
          onClick={() => setActiveArticle(null)}
        >
          <article
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90dvh] rounded-none bg-[#111211] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-ink/10 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em]">
                <span className="text-bengalred font-semibold">{t(activeArticle.tag)}</span>
                <span className="text-ash">· {t(activeArticle.date)}</span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-full text-ash hover:text-ink hover:bg-ink/10"
                aria-label={t(UI.controls.close)}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-6">
              <h2 className="font-display font-semibold text-2xl sm:text-4xl text-ink leading-tight">
                {t(activeArticle.title)}
              </h2>
              <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                {t(activeArticle.excerpt)}
              </p>

              <figure className="rounded-none overflow-hidden border border-ink/15 bg-transparent">
                <img
                  src={activeArticle.heroImage}
                  alt={t(activeArticle.title)}
                  className="w-full max-h-80 object-cover archival-photo"
                />
                <figcaption className="px-4 py-2 text-[10px] text-ash border-t border-ink/10">
                  {t(activeArticle.heroCredit)}
                </figcaption>
              </figure>

              <div className="space-y-4 text-sm sm:text-[15.5px] leading-[1.85] text-ink/90">
                {activeArticle.paragraphs.map((p, i) => (
                  <p key={i}>{t(p)}</p>
                ))}
              </div>

              {/* Key Takeaways */}
              <div className="rounded-none bg-bengalgreen/15 border border-bengalgreen/40 p-5">
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-bengalgreen font-semibold mb-3">
                  {t({ en: 'Key Historical Takeaways', bn: 'মূল ঐতিহাসিক দিকসমূহ' })}
                </h3>
                <ul className="space-y-2.5">
                  {activeArticle.keyTakeaways.map((kt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/90">
                      <CheckCircle2 className="w-4 h-4 text-bengalgreen shrink-0 mt-0.5" />
                      <span>{t(kt)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* References */}
              <div className="pt-4 border-t border-ink/10">
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-ash font-semibold mb-2.5">
                  {t({ en: 'Verified References', bn: 'তথ্যসূত্র' })}
                </h3>
                <ul className="space-y-2">
                  {activeArticle.references.map((ref, i) => (
                    <li key={i}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-ink/85 hover:text-bengalred underline underline-offset-4"
                      >
                        <span>{t(ref.title)}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      )}

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
