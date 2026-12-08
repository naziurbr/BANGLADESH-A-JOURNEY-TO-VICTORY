import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, MapPin } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { TIMELINE_EVENTS, type TimelineEvent } from '../data/timeline';
import type { PageId } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';
import { Footer } from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

interface StoryPageProps {
  onNavigate: (page: PageId) => void;
  onEnterChapter: (index: number) => void;
  reducedMotion: boolean;
}

export const StoryPage: React.FC<StoryPageProps> = ({
  onNavigate,
  onEnterChapter,
  reducedMotion,
}) => {
  const { lang, t, n } = useLanguage();
  const [eraFilter, setEraFilter] = useState<'all' | TimelineEvent['era']>('all');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.story-chapter-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const filteredEvents =
    eraFilter === 'all'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.era === eraFilter);

  const eraTabs: Array<{ id: 'all' | TimelineEvent['era']; label: { en: string; bn: string } }> = [
    { id: 'all', label: { en: 'All Years', bn: 'সকল পর্ব' } },
    { id: 'roots', label: { en: '1947 Roots', bn: '১৯৪৭ পটভূমি' } },
    { id: 'awakening', label: { en: '1948–1970', bn: '১৯৪৮–১৯৭০' } },
    { id: 'struggle', label: { en: '1971 Struggle', bn: '১৯৭১ সংগ্রাম' } },
    { id: 'victory', label: { en: '16 Dec Victory', bn: '১৬ ডিসেম্বর বিজয়' } },
    { id: 'legacy', label: { en: 'Legacy', bn: 'উত্তরাধিকার' } },
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-transparent text-ink">
      {/* Header */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 px-6 sm:px-10 max-w-6xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.3em] text-bengalred font-medium">
          {t({ en: 'SIX CHAPTERS & CHRONOLOGY', bn: 'ছয় অধ্যায় ও কালানুক্রমিক ইতিহাস' })}
        </p>
        <h1 className="mt-4 font-display font-light text-4xl sm:text-5xl md:text-6xl tracking-tight text-ink">
          {t({ en: 'The Story of 1971', bn: 'একাত্তরের সম্পূর্ণ আখ্যান' })}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-ash max-w-2xl leading-relaxed">
          {t({
            en: 'Read the six chapters in editorial depth, or step directly into any full-screen interactive environment to explore artifacts by drag and parallax.',
            bn: 'ছয়টি অধ্যায়ের পূর্ণাঙ্গ প্রামাণ্য বিবরণ পড়ুন, অথবা যেকোনো অধ্যায়ের পূর্ণ-পর্দার ইন্টারেক্টিভ পরিবেশে প্রবেশ করে ঐতিহাসিক নিদর্শন ঘুরে দেখুন।',
          })}
        </p>
      </section>

      {/* Six Chapters Editorial Sequence */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 space-y-20 sm:space-y-28 pb-24">
        {CHAPTERS.map((ch, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={ch.id}
              className="story-chapter-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Visual Plate */}
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="group relative rounded-none overflow-hidden border border-white/15 bg-slateforest shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={ch.sceneImage}
                      alt={t(ch.sceneCredit)}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-col items-start justify-between gap-2.5 sm:bottom-4 sm:left-4 sm:right-4 sm:flex-row sm:items-end sm:gap-4">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-bengalred sm:inline">
                        {lang === 'bn' ? `অধ্যায় ${ch.numberBn}` : `CHAPTER ${ch.number}`}
                      </span>
                      <p className="mt-0.5 text-xs text-ink/85 inline-flex items-center gap-1 sm:mt-0 sm:ml-3">
                        <MapPin className="w-3 h-3 text-bengalgreen shrink-0" />
                        <span className="leading-snug">{t(ch.location)}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => onEnterChapter(ch.index)}
                      data-cursor="EXPLORE"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none bg-[#0c0d0c]/85 backdrop-blur-md border border-ink/25 hover:bg-bengalred hover:border-bengalred text-[10px] uppercase tracking-[0.18em] text-ink transition-all shrink-0"
                    >
                      <span>{t({ en: 'Enter Scene', bn: 'দৃশ্যে প্রবেশ' })}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-[10px] text-ash/75 px-1">{t(ch.sceneCredit)}</p>
              </div>

              {/* Editorial Copy */}
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                <p className="text-[11px] uppercase tracking-[0.24em] text-bengalgreen font-semibold">
                  {t(ch.period)}
                </p>
                <h2 className="mt-2 font-display font-semibold text-2xl sm:text-3xl text-ink">
                  {t(ch.title)}
                </h2>

                <p className="mt-4 text-sm sm:text-base text-ink/90 leading-relaxed">
                  {t(ch.narrative)}
                </p>
                <p className="mt-3 text-sm text-ash leading-relaxed">{t(ch.secondaryNote)}</p>

                {ch.quote && (
                  <blockquote className="mt-5 pl-4 border-l-2 border-bengalred">
                    <p className="text-sm italic text-ink/95">{t(ch.quote.text)}</p>
                    <footer className="mt-1 text-[11px] text-ash">
                      — {t(ch.quote.attribution)}
                    </footer>
                  </blockquote>
                )}

                <div className="mt-6 flex items-center gap-5 pt-4 border-t border-ink/10">
                  <div>
                    <p className="text-xl font-display font-bold text-ink">{t(ch.keyStat.value)}</p>
                    <p className="text-[11px] text-ash">{t(ch.keyStat.label)}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Complete Interactive Historical Timeline */}
      <section className="bg-white/[0.02] border-t border-white/15 py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ink/10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-bengalred font-medium">
                {t({ en: 'VERIFIED CHRONOLOGY · 1947 — 1982', bn: 'যাচাইকৃত কালক্রম · ১৯৪৭ — ১৯৮২' })}
              </p>
              <h2 className="mt-2 font-display font-light text-3xl sm:text-4xl text-ink">
                {t({ en: 'Historical Timeline', bn: 'ঐতিহাসিক ঘটনাপঞ্জি' })}
              </h2>
            </div>

            {/* Era filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {eraTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setEraFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-none text-[11px] transition-all border ${
                    eraFilter === tab.id
                      ? 'bg-bengalred border-bengalred text-ink font-medium'
                      : 'bg-[#0c0d0c]/60 border-ink/15 text-ash hover:text-ink hover:border-ink/30'
                  }`}
                >
                  {t(tab.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 relative">
            {/* Vertical spine */}
            <div className="absolute left-3 sm:left-[124px] top-0 bottom-0 w-px bg-mutedgreen/80" />

            <div className="space-y-8">
              {filteredEvents.map((ev) => (
                <div key={ev.id} className="relative pl-10 sm:pl-40">
                  {/* Dot on spine */}
                  <span
                    className={`absolute left-[7px] sm:left-[118px] top-2 w-3 h-3 rounded-full border-2 ${
                      ev.highlight
                        ? 'bg-bengalred border-ink shadow-[0_0_16px_rgba(244,42,65,0.75)]'
                        : 'bg-slateforest border-bengalgreen'
                    }`}
                  />
                  {/* Year tag desktop */}
                  <span className="hidden sm:block absolute left-0 top-1 w-24 text-right font-mono text-sm font-semibold text-ink/80">
                    {n(ev.year)}
                  </span>

                  <div className="rounded-none bg-[#0c0d0c]/70 border border-ink/10 hover:border-white/15 p-5 sm:p-6 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-bengalred font-medium">
                        {t(ev.date)}
                      </span>
                      <button
                        onClick={() => onEnterChapter(ev.chapterIndex)}
                        className="text-[10px] uppercase tracking-[0.18em] text-bengalgreen hover:text-ink transition-colors"
                      >
                        {t({
                          en: `Chapter 0${ev.chapterIndex + 1} ↗`,
                          bn: `অধ্যায় ০${n(ev.chapterIndex + 1)} ↗`,
                        })}
                      </button>
                    </div>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-display font-semibold text-ink">
                      {t(ev.title)}
                    </h3>
                    <p className="mt-2 text-sm text-ink/85 leading-relaxed">{t(ev.summary)}</p>
                    <p className="mt-2 text-xs text-ash leading-relaxed">{t(ev.significance)}</p>
                    <a
                      href={ev.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-[11px] text-ash hover:text-ink underline underline-offset-4"
                    >
                      <span>
                        {t(UI.controls.sourceLink)}: {t(ev.sourceName)}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
