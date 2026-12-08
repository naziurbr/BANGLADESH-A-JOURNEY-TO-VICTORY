import React, { useState, useEffect, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { PageId } from '../i18n/types';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';
import { Footer } from '../components/Footer';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

const NEW_ILLUSTRATION_PLATES = [
  {
    id: 'gal-opening-river',
    src: '/images/scenes/opening-river-paint.jpg',
    title: { en: 'Misty Bengal River (Opening)', bn: 'কুয়াশাচ্ছন্ন বাংলার নদী (ভূমিকা)' },
    date: { en: 'Pre-1971 · Artwork', bn: '১৯৭১-পূর্ব · শিল্পকর্ম' },
    location: { en: 'Bengal Delta', bn: 'বাংলা বদ্বীপ' },
    category: 'illustrations' as const,
    mediaType: 'illustration' as const,
    caption: {
      en: 'Original ink-and-watercolor illustration depicting quiet river life and wooden nouka boats prior to the outbreak of war in March 1971.',
      bn: '১৯৭১ সালের মার্চের আগে বাংলার শান্ত নদীজীবন ও কাঠের নৌকার মৌলিক কালি ও জলরঙ শিল্পকর্ম।',
    },
    alt: {
      en: 'Original watercolor illustration of a misty Bengal river with wooden boats and faint red horizon glow',
      bn: 'কুয়াশাচ্ছন্ন বাংলার নদী, কাঠের নৌকা ও দিগন্তে মৃদু লাল আভার জলরঙ শিল্পকর্ম',
    },
    credit: {
      en: 'Original Editorial Illustration · Commissioned for this documentary',
      bn: 'মৌলিক শিল্পকর্ম · এই প্রামাণ্য অভিজ্ঞতার জন্য নির্মিত',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
  },
  {
    id: 'gal-doorway-1971',
    src: '/images/scenes/ch04-memory-rain.jpg',
    title: { en: 'The Open Doorway (Vigil)', bn: 'খোলা দুয়ার (স্মরণ)' },
    date: { en: '1971 · Artwork', bn: '১৯৭১ · শিল্পকর্ম' },
    location: { en: 'Rural East Bengal', bn: 'গ্রামীণ বাংলা' },
    category: 'illustrations' as const,
    mediaType: 'illustration' as const,
    caption: {
      en: 'Symbolic ink-and-wash painting honoring the nearly ten million people forced to leave their homes during the 1971 monsoon.',
      bn: '১৯৭১-এর বর্ষায় ঘরছাড়া প্রায় এক কোটি মানুষের স্মরণে প্রতীকী কালি ও জলরঙ শিল্পকর্ম।',
    },
    alt: {
      en: 'Original watercolor painting looking through an open bamboo doorway at distant families walking through rain toward dawn light, with an earthen oil lamp burning inside',
      bn: 'খোলা বাঁশের দরজা দিয়ে বর্ষার ভোরে দূরে হেঁটে যাওয়া বাস্তুচ্যুত পরিবার ও ঘরে জ্বলন্ত মাটির প্রদীপের জলরঙ শিল্পকর্ম',
    },
    credit: {
      en: 'Original Editorial Illustration · Commissioned for this documentary',
      bn: 'মৌলিক শিল্পকর্ম · এই প্রামাণ্য অভিজ্ঞতার জন্য নির্মিত',
    },
    sourceUrl: 'https://www.unhcr.org/news/stories/unhcr-honoured-bangladesh-helping-millions-1971-conflict',
  },
  {
    id: 'gal-legacy-light',
    src: '/images/scenes/ch06-legacy-light.jpg',
    title: { en: 'Reflection & Tomorrow', bn: 'স্মৃতি ও আগামী' },
    date: { en: 'Present · Artwork', bn: 'বর্তমান · শিল্পকর্ম' },
    location: { en: 'Dhaka & Savar', bn: 'ঢাকা ও সাভার' },
    category: 'illustrations' as const,
    mediaType: 'illustration' as const,
    caption: {
      en: 'Luminous watercolor closing plate pairing Jatiyo Sangsad Bhaban with the distant reflection of the National Martyrs’ Memorial across quiet water.',
      bn: 'জাতীয় সংসদ ভবন এবং দূর দিগন্তে জাতীয় স্মৃতিসৌধের প্রতিচ্ছবিসহ উজ্জ্বল জলরঙ সমাপনী শিল্পকর্ম।',
    },
    alt: {
      en: 'Bright ivory watercolor illustration showing Jatiyo Sangsad Bhaban, a modern river bridge, small boats, and the National Martyrs Memorial in mist',
      bn: 'উজ্জ্বল জলরঙ শিল্পকর্মে জাতীয় সংসদ ভবন, সেতু, নৌকা ও কুয়াশায় জাতীয় স্মৃতিসৌধ',
    },
    credit: {
      en: 'Original Editorial Illustration · Commissioned for this documentary',
      bn: 'মৌলিক শিল্পকর্ম · এই প্রামাণ্য অভিজ্ঞতার জন্য নির্মিত',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
  },
];

const CATEGORIES: { id: GalleryCategory; label: { en: string; bn: string } }[] = [
  { id: 'all', label: { en: 'ALL', bn: 'সকল' } },
  { id: 'awakening', label: { en: '1952–1970', bn: '১৯৫২–১৯৭০' } },
  { id: 'struggle', label: { en: 'STRUGGLE', bn: 'সংগ্রাম' } },
  { id: 'victory', label: { en: 'VICTORY', bn: 'বিজয়' } },
  { id: 'monuments', label: { en: 'MEMORIALS', bn: 'স্মৃতিসৌধ' } },
  { id: 'illustrations', label: { en: 'ARTWORKS', bn: 'শিল্পকর্ম' } },
];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const { lang, t, n } = useLanguage();
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const allItems = useMemo(() => [...GALLERY_ITEMS, ...NEW_ILLUSTRATION_PLATES], []);
  const filtered = useMemo(
    () => (category === 'all' ? allItems : allItems.filter((i) => i.category === category)),
    [allItems, category]
  );

  const activeItem = selectedIdx !== null ? filtered[selectedIdx] ?? null : null;

  useEffect(() => {
    setZoomed(false);
  }, [selectedIdx]);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setSelectedIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, filtered.length]);

  return (
    <div className="min-h-screen text-[#F5F5F0]">
      {/* Editorial Hero with Faded Backdrop */}
      <section className="relative overflow-hidden px-6 pb-14 pt-32 sm:px-10 sm:pt-40">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-full max-w-3xl opacity-20">
          <img
            src="/images/archive/surrender-1971.jpg"
            alt=""
            className="h-full w-full object-cover filter grayscale sepia contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111211] via-[#111211]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111211] via-transparent to-[#111211]/60" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#F42A41]">
            {n('04')} / {lang === 'en' ? 'VISUAL ARCHIVE' : 'আলোকচিত্রশালা'}
          </p>
          <h1 className="mt-3 font-display-en text-5xl font-black uppercase tracking-[0.04em] sm:text-7xl">
            {t(UI.nav.gallery)}
          </h1>

          {/* Signature Zendetta-style Red Quote Block with Thin Underline */}
          <div className="mt-10 max-w-xl sm:ml-24">
            <span className="font-serif text-4xl leading-none text-[#F42A41]" aria-hidden="true">
              “
            </span>
            <p className="-mt-2 text-xs uppercase leading-[1.9] tracking-[0.14em] text-[#F5F5F0]/80 sm:text-sm">
              {lang === 'en'
                ? 'Every real historical photograph here is separated transparently from our original painted illustrations—preserving verified memory with date, place, and attribution.'
                : 'এখানে প্রতিটি প্রকৃত ঐতিহাসিক আলোকচিত্রকে আমাদের মৌলিক শিল্পকর্ম থেকে সুস্পষ্টভাবে আলাদা করে তারিখ, স্থান ও তথ্যসূত্রসহ সংরক্ষণ করা হয়েছে।'}
            </p>
            <div className="mt-4 h-px w-48 bg-[#F42A41]/75" />
          </div>
        </div>
      </section>

      {/* Bare Underline Filter Strip (horizontally scrollable on narrow phones) */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-10">
        <div className="no-scrollbar flex flex-nowrap items-center gap-x-6 gap-y-3 overflow-x-auto border-b border-white/10 pb-4 sm:flex-wrap sm:gap-x-7">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategory(cat.id);
                  setSelectedIdx(null);
                }}
                data-cursor="OPEN"
                className={`relative shrink-0 whitespace-nowrap pb-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${
                  active ? 'text-[#F5F5F0]' : 'text-[#A5A5A5] hover:text-[#F5F5F0]'
                }`}
              >
                {t(cat.label)}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#F42A41]" />
                )}
              </button>
            );
          })}
          <span className="ml-auto shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A5A5]">
            {n(filtered.length)} {lang === 'en' ? 'PLATES' : 'টি প্লেট'}
          </span>
        </div>

        {/* Frameless 3-Column Monograph Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              data-cursor="VIEW"
              className="group flex flex-col text-left focus-visible:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  src={item.src}
                  alt={t(item.alt)}
                  loading="lazy"
                  className="archival-plate h-full w-full object-cover group-hover:scale-105"
                />
                {/* Subtle red duotone tint on hover corner */}
                <span className="absolute left-0 top-0 bg-[#0b0c0b]/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#F5F5F0]/85">
                  {item.mediaType === 'archival'
                    ? t(UI.controls.archivalBadge)
                    : t(UI.controls.illustrationBadge)}
                </span>
              </div>

              <h2 className="mt-3.5 text-sm font-semibold leading-snug text-[#F5F5F0] group-hover:text-[#F42A41] transition-colors">
                {t(item.title)}
              </h2>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                {t(item.date)} · {t(item.location)}
              </p>
              <span className="mt-2.5 block h-px w-10 bg-[#F42A41]/70 transition-all duration-300 group-hover:w-20 group-hover:bg-[#F42A41]" />
            </button>
          ))}
        </div>
      </section>

      {/* Sharp Red-Bordered Lightbox */}
      {activeItem && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activeItem.title)}
          data-no-drag="true"
          onClick={() => setSelectedIdx(null)}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/90 p-2.5 sm:p-6 lg:p-10"
        >
          {/* Desktop side arrows (hidden on < lg so they never cover caption text on phone/tablet!) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx - 1 + filtered.length) % filtered.length);
            }}
            aria-label={t(UI.controls.prevChapter)}
            className="fixed left-4 top-1/2 z-20 hidden -translate-y-1/2 border border-white/20 bg-black/80 p-3 text-[#F5F5F0] hover:border-[#F42A41] hover:text-[#F42A41] lg:flex xl:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx + 1) % filtered.length);
            }}
            aria-label={t(UI.controls.nextChapter)}
            className="fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 border border-white/20 bg-black/80 p-3 text-[#F5F5F0] hover:border-[#F42A41] hover:text-[#F42A41] lg:flex xl:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto border border-[#F42A41]/75 bg-[#0e0f0e]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-white/10 bg-[#0e0f0e]/95 px-4 py-2.5 backdrop-blur-sm sm:px-5 sm:py-3">
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-[#F42A41] sm:tracking-[0.2em]">
                {n(selectedIdx + 1)} / {n(filtered.length)} ·{' '}
                {activeItem.mediaType === 'archival'
                  ? t(UI.controls.archivalBadge)
                  : t(UI.controls.illustrationBadge)}
              </span>
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
                {/* Inline Prev/Next controls on mobile & tablet */}
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx - 1 + filtered.length) % filtered.length)}
                  aria-label={t(UI.controls.prevChapter)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-[#F5F5F0] hover:border-[#F42A41] hover:text-[#F42A41] lg:hidden"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % filtered.length)}
                  aria-label={t(UI.controls.nextChapter)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-[#F5F5F0] hover:border-[#F42A41] hover:text-[#F42A41] lg:hidden"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={lang === 'bn' ? 'বড় করে দেখুন' : 'Zoom'}
                  className="inline-flex h-8 w-8 items-center justify-center text-[#A5A5A5] hover:text-white"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label={t(UI.controls.close)}
                  className="inline-flex h-8 w-8 items-center justify-center text-[#A5A5A5] hover:text-[#F42A41]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-auto bg-black">
              <img
                src={activeItem.src}
                alt={t(activeItem.alt)}
                className={`mx-auto transition-transform duration-300 ${
                  zoomed ? 'max-h-none scale-150 cursor-zoom-out' : 'max-h-[48dvh] sm:max-h-[58dvh] w-full object-contain cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-end sm:p-6">
              <div className="max-w-2xl">
                <h3 className="font-display-en text-xl font-bold uppercase tracking-[0.04em] text-[#F5F5F0]">
                  {t(activeItem.title)}
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F42A41]">
                  {t(activeItem.date)} · {t(activeItem.location)}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#F5F5F0]/80 sm:text-sm">
                  {t(activeItem.caption)}
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                  {t(activeItem.credit)}
                </p>
              </div>

              <a
                href={activeItem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#F42A41] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F42A41] hover:bg-[#F42A41] hover:text-[#0c0d0c]"
              >
                <span>{t(UI.controls.sourceLink)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
