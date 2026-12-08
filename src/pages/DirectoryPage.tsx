import React, { useState, useMemo } from 'react';
import { Search, MapPin, ExternalLink, User, Landmark, Building2, Map, Archive } from 'lucide-react';
import { DIRECTORY_ENTRIES, type DirectoryCategory } from '../data/directory';
import type { PageId } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';
import { Footer } from '../components/Footer';

interface DirectoryPageProps {
  onNavigate: (page: PageId) => void;
}

export const DirectoryPage: React.FC<DirectoryPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [cat, setCat] = useState<DirectoryCategory>('all');
  const [query, setQuery] = useState('');

  const tabs: Array<{ id: DirectoryCategory; label: { en: string; bn: string } }> = [
    { id: 'all', label: { en: 'All Entries', bn: 'সবগুলো' } },
    { id: 'figures', label: { en: 'Historical Figures', bn: 'বরেণ্য ব্যক্তিত্ব' } },
    { id: 'museums', label: { en: 'Museums', bn: 'জাদুঘর' } },
    { id: 'memorials', label: { en: 'Memorials', bn: 'স্মৃতিসৌধ' } },
    { id: 'locations', label: { en: 'Historic Sites', bn: 'ঐতিহাসিক স্থান' } },
    { id: 'archives', label: { en: 'Archives', bn: 'আর্কাইভ' } },
  ];

  const iconMap: Record<Exclude<DirectoryCategory, 'all'>, React.FC<{ className?: string }>> = {
    figures: User,
    museums: Building2,
    memorials: Landmark,
    locations: Map,
    archives: Archive,
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIRECTORY_ENTRIES.filter((entry) => {
      if (cat !== 'all' && entry.category !== cat) return false;
      if (!q) return true;
      return (
        entry.name.en.toLowerCase().includes(q) ||
        entry.name.bn.toLowerCase().includes(q) ||
        entry.role.en.toLowerCase().includes(q) ||
        entry.role.bn.toLowerCase().includes(q) ||
        entry.location.en.toLowerCase().includes(q) ||
        entry.location.bn.toLowerCase().includes(q) ||
        entry.description.en.toLowerCase().includes(q) ||
        entry.description.bn.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  return (
    <div className="min-h-screen bg-transparent text-ink">
      <section className="pt-32 pb-10 sm:pt-40 px-6 sm:px-10 max-w-6xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.3em] text-bengalred font-medium">
          {t({ en: 'PEOPLE, PLACES & INSTITUTIONS', bn: 'ব্যক্তিত্ব, স্থান ও প্রতিষ্ঠান' })}
        </p>
        <h1 className="mt-4 font-display font-light text-4xl sm:text-5xl md:text-6xl tracking-tight text-ink">
          {t(UI.nav.directory)}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-ash max-w-2xl leading-relaxed">
          {t({
            en: 'A curated reference directory of key leaders, freedom fighters, public museums, national memorials, historic sites, and open-access archives.',
            bn: 'মুক্তিযুদ্ধের বরেণ্য নেতা, মুক্তিযোদ্ধা, জাদুঘর, জাতীয় স্মৃতিসৌধ, ঐতিহাসিক প্রাঙ্গণ ও উন্মুক্ত আর্কাইভের যাচাইকৃত নির্দেশিকা।',
          })}
        </p>

        {/* Search & Filter Row */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCat(tab.id)}
                className={`px-3.5 py-2 rounded-none text-xs border transition-all ${
                  cat === tab.id
                    ? 'bg-bengalgreen border-bengalgreen text-ink font-medium'
                    : 'bg-white/[0.03] border-ink/15 text-ash hover:text-ink hover:border-ink/35'
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-ash absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t({ en: 'Search directory…', bn: 'অনুসন্ধান করুন…' })}
              aria-label={t({ en: 'Search historical directory', bn: 'নির্দেশিকায় খুঁজুন' })}
              className="w-full pl-10 pr-4 py-2.5 rounded-none bg-[#151615] border border-white/15 text-xs sm:text-sm text-ink placeholder:text-ash/70 focus:border-bengalred focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 sm:px-10 pb-24">
        {results.length === 0 ? (
          <div className="rounded-none border border-ink/10 bg-white/[0.02] p-12 text-center text-sm text-ash">
            {t({
              en: 'No matching directory entries found. Try clearing your search filter.',
              bn: 'কোনো ফলাফল পাওয়া যায়নি। অনুগ্রহ করে অনুসন্ধান শব্দ পরিবর্তন করুন।',
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {results.map((entry) => {
              const Icon = iconMap[entry.category];
              return (
                <article
                  key={entry.id}
                  className="rounded-none bg-white/[0.025] border border-ink/10 hover:border-white/15 p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0c0d0c]/70 border border-ink/10 text-[10px] uppercase tracking-[0.18em] text-bengalgreen font-semibold">
                        <Icon className="w-3 h-3" />
                        {t(tabs.find((tb) => tb.id === entry.category)!.label)}
                      </span>
                      <span className="text-[11px] font-mono text-ash text-right">
                        {t(entry.periodOrYear)}
                      </span>
                    </div>

                    <h2 className="mt-3.5 text-lg sm:text-xl font-display font-semibold text-ink">
                      {t(entry.name)}
                    </h2>
                    <p className="text-xs text-bengalred/90 mt-0.5 font-medium">{t(entry.role)}</p>
                    <p className="mt-3 text-xs sm:text-sm text-ash leading-relaxed">
                      {t(entry.description)}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-ink/10 flex items-center justify-between gap-3 text-[11px] text-ash">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <MapPin className="w-3 h-3 text-bengalgreen shrink-0" />
                      <span className="truncate">{t(entry.location)}</span>
                    </span>
                    {entry.url && (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-ink/80 hover:text-bengalred shrink-0 transition-colors"
                      >
                        <span>{t({ en: 'Reference', bn: 'সূত্র' })}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
