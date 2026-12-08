import React from 'react';
import { ShieldCheck, BookOpen, Globe2, Headphones, ArrowUpRight, Sparkles } from 'lucide-react';
import type { PageId } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';
import { Footer } from '../components/Footer';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onEnterChapter: (index: number) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onEnterChapter }) => {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: ShieldCheck,
      title: { en: 'Verified Historical Integrity', bn: 'যাচাইকৃত ঐতিহাসিক সত্যতা' },
      body: {
        en: 'Every date, seat count, sector record, and quotation is grounded in established references—including Banglapedia, the Liberation War Museum, UNESCO Memory of the World, and UNHCR records. Where scholarly ranges exist, we state them transparently.',
        bn: 'প্রতিটি তারিখ, পরিসংখ্যান, সেক্টর তথ্য ও উদ্ধৃতি বাংলাপিডিয়া, মুক্তিযুদ্ধ জাদুঘর, ইউনেস্কো ও ইউএনএইচসিআরের নথি থেকে যাচাইকৃত। গবেষকদের মধ্যে সংখ্যার ভিন্নতা থাকলে তা স্বচ্ছভাবে উল্লেখ করা হয়েছে।',
      },
    },
    {
      icon: Sparkles,
      title: { en: 'Clear Media Distinction', bn: 'আলোকচিত্র ও শিল্পকর্মের স্পষ্ট বিভাজন' },
      body: {
        en: 'We never present AI-generated imagery as archival photography. Panoramic chapter backgrounds are clearly labeled as original editorial illustrations, while historical photographs carry source credits and verified dates.',
        bn: 'আমরা কখনোই কৃত্রিম শিল্পকর্মকে ঐতিহাসিক আলোকচিত্র হিসেবে উপস্থাপন করি না। প্রতিটি অধ্যায়ের পটভূমি স্পষ্টভাবে ‘মৌলিক শিল্পকর্ম’ এবং ঐতিহাসিক ছবিগুলো যথাযথ তথ্যসূত্রসহ চিহ্নিত।',
      },
    },
    {
      icon: BookOpen,
      title: { en: 'Dignified Remembrance', bn: 'মর্যাদাপূর্ণ শ্রদ্ধা ও স্মরণ' },
      body: {
        en: 'Martyrs, freedom fighters, Birangona women survivors, displaced families, and ordinary citizens are commemorated with sensitivity and solemn respect—never graphic sensationalism or fabricated testimonies.',
        bn: 'শহীদ, মুক্তিযোদ্ধা, বীরাঙ্গনা নারী, শরণার্থী ও সাধারণ মানুষকে গভীর সংবেদনশীলতা ও মর্যাদার সাথে স্মরণ করা হয়েছে—কোনো অতিরঞ্জন বা কাল্পনিক জবানবন্দি ব্যতিরেকে।',
      },
    },
    {
      icon: Globe2,
      title: { en: 'Native Bilingual Design', bn: 'স্বাভাবিক দ্বিভাষিক উপস্থাপনা' },
      body: {
        en: 'Written for both global readers and Bengali-speaking generations with instant zero-reload switching between English and natural, culturally resonant Bengali.',
        bn: 'বিশ্বজুড়ে পাঠক এবং বাংলাভাষী নতুন প্রজন্মের জন্য ইংরেজি ও স্বাভাবিক, সমৃদ্ধ বাংলায় তাৎক্ষণিক ভাষা পরিবর্তনের পূর্ণ ব্যবস্থা।',
      },
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-ink">
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-6 sm:px-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/scenes/opening-bengal.jpg"
            alt=""
            className="w-full h-full object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/65 to-void" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.3em] text-bengalred font-medium">
            {t({ en: 'ABOUT THE PROJECT · 16 DECEMBER', bn: 'প্রকল্প পরিচিতি · ১৬ ডিসেম্বর' })}
          </p>
          <h1 className="mt-4 font-display font-light text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.08] text-ink">
            {t({
              en: 'A Digital Museum Built to Preserve Living Memory.',
              bn: 'জীবন্ত ইতিহাস সংরক্ষণে নির্মিত একটি ডিজিটাল জাদুঘর।',
            })}
          </h1>
          <p className="mt-6 text-base sm:text-lg text-ash max-w-2xl leading-relaxed">
            {t({
              en: 'Bangladesh: A Journey to Victory is an interactive historical documentary commemorating the Liberation War of 1971 and Victory Day (16 December 1971)—blending atmospheric visual environments, real archival photography, procedural soundscapes, and bilingual scholarship.',
              bn: '‘বাংলাদেশ: বিজয়ের পথে যাত্রা’ হলো ১৯৭১ সালের মহান মুক্তিযুদ্ধ ও ১৬ই ডিসেম্বর বিজয় দিবস স্মরণে নির্মিত একটি ইন্টারেক্টিভ ঐতিহাসিক প্রামাণ্য অভিজ্ঞতা—যেখানে শিল্পসম্মত পরিবেশচিত্র, যাচাইকৃত ঐতিহাসিক আলোকচিত্র, আবহ সংগীত ও দ্বিভাষিক তথ্য একত্রে মিলিত হয়েছে।',
            })}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => onEnterChapter(0)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-bengalgreen hover:bg-[#00805e] text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors"
            >
              <span>{t(UI.controls.enterExperience)}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('story')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#141514]/90 border border-white/15 hover:border-ink/40 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors"
            >
              <span>{t(UI.nav.story)}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Core Editorial Pillars */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-16 border-t border-ink/10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-bengalgreen font-semibold">
          {t({ en: 'EDITORIAL PRINCIPLES', bn: 'সম্পাদকীয় নীতিমালা' })}
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-display font-light text-ink">
          {t({
            en: 'History Told With Care, Clarity & Respect',
            bn: 'যত্ন, স্বচ্ছতা ও শ্রদ্ধায় বলা ইতিহাস',
          })}
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <article
                key={idx}
                className="rounded-none bg-white/[0.025] border border-white/15 p-6 sm:p-8 hover:border-bengalgreen/70 transition-colors"
              >
                <div className="w-10 h-10 rounded-none bg-bengalgreen/20 border border-bengalgreen/40 flex items-center justify-center text-bengalgreen mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-semibold text-ink">{t(p.title)}</h3>
                <p className="mt-2.5 text-sm text-ash leading-relaxed">{t(p.body)}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Primary Reference Institutions */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-16 border-t border-ink/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-bengalred font-semibold">
              {t({ en: 'KEY SOURCES', bn: 'প্রধান তথ্যসূত্র' })}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-display font-light text-ink">
              {t({ en: 'Institutions & Archives Cited', bn: 'উল্লিখিত প্রতিষ্ঠান ও আর্কাইভ' })}
            </h2>
            <p className="mt-3 text-sm text-ash leading-relaxed">
              {t({
                en: 'Readers wishing to conduct deeper academic or archival research are warmly encouraged to consult these foundational open repositories directly.',
                bn: 'অধিকতর গবেষণা ও মূল নথি অধ্যয়নের জন্য পাঠকদের নিচের নির্ভরযোগ্য প্রতিষ্ঠান ও আর্কাইভগুলো সরাসরি দেখার অনুরোধ করা হলো।',
              })}
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-ink/10 border-y border-ink/10">
            {[
              {
                name: { en: 'Liberation War Museum, Dhaka', bn: 'মুক্তিযুদ্ধ জাদুঘর, ঢাকা' },
                note: { en: 'Established 22 March 1996 · Agargaon campus (2017)', bn: 'প্রতিষ্ঠিত ২২ মার্চ ১৯৯৬ · আগারগাঁও ভবন (২০১৭)' },
                url: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
              },
              {
                name: { en: 'Banglapedia — Asiatic Society of Bangladesh', bn: 'বাংলাপিডিয়া — বাংলাদেশ এশিয়াটিক সোসাইটি' },
                note: { en: 'War of Liberation, Language Movement & National Memorial entries', bn: 'মুক্তিযুদ্ধ, ভাষা আন্দোলন ও জাতীয় স্মৃতিসৌধ নিবন্ধসমূহ' },
                url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
              },
              {
                name: { en: 'UNESCO Memory of the World Register', bn: 'ইউনেস্কো মেমোরি অব দ্য ওয়ার্ল্ড রেজিস্টার' },
                note: { en: 'Historic 7th March Speech (inscribed 30 October 2017)', bn: 'ঐতিহাসিক ৭ই মার্চের ভাষণ (অন্তর্ভুক্তি ৩০ অক্টোবর ২০১৭)' },
                url: 'https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman',
              },
              {
                name: { en: 'UNHCR Historical Records (1971)', bn: 'ইউএনএইচসিআর ঐতিহাসিক প্রতিবেদন (১৯৭১)' },
                note: { en: 'Humanitarian focal-point operation for ~10 million refugees', bn: 'প্রায় এক কোটি শরণার্থীর আন্তর্জাতিক ত্রাণ সমন্বয় নথি' },
                url: 'https://www.unhcr.org/news/stories/unhcr-honoured-bangladesh-helping-millions-1971-conflict',
              },
            ].map((src, i) => (
              <a
                key={i}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="group py-4 flex items-center justify-between gap-4 hover:pl-2 transition-all"
              >
                <div>
                  <p className="text-sm sm:text-base font-medium text-ink group-hover:text-bengalred transition-colors">
                    {t(src.name)}
                  </p>
                  <p className="text-xs text-ash mt-0.5">{t(src.note)}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ash group-hover:text-bengalred shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Craft & Accessibility Note */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-14">
        <div className="rounded-none bg-[#121614]/95 border border-white/15 p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <Headphones className="w-6 h-6 text-bengalred shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-display font-semibold text-ink">
                {t({ en: 'Built for Accessibility & Quiet Performance', bn: 'সবার জন্য সহজগম্য ও মসৃণ অভিজ্ঞতা' })}
              </h3>
              <p className="mt-1.5 text-sm text-ash leading-relaxed">
                {t({
                  en: 'Supports keyboard navigation, screen-reader labels, written narration transcripts, non-autoplay procedural Web Audio synthesis, prefers-reduced-motion, touch-friendly mobile gestures, and an automatic SVG fallback whenever WebGL is unavailable.',
                  bn: 'কিবোর্ড নেভিগেশন, ধারাভাষ্যের লিখিত রূপ, অনুমতিভিত্তিক ওয়েব অডিও, রিডিউসড-মোশন সমর্থন, মোবাইল সোয়াইপ ও ওয়েবজিএল না থাকলে স্বয়ংক্রিয় এসভিজি পতাকা প্রদর্শনের সুবিধা রয়েছে।',
                })}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('directory')}
            className="shrink-0 px-5 py-3 border border-white/25 hover:border-[#F42A41] hover:bg-[#F42A41] hover:text-[#0c0d0c] text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F0] transition-all"
          >
            {t({ en: 'Explore Archives', bn: 'আর্কাইভ দেখুন' })}
          </button>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
