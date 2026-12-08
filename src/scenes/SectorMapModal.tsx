import React, { useEffect, useState } from 'react';
import { X, Compass, Shield, ExternalLink } from 'lucide-react';
import { WAR_SECTORS } from '../data/sectors';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';

interface SectorMapModalProps {
  open: boolean;
  onClose: () => void;
}

export const SectorMapModal: React.FC<SectorMapModalProps> = ({ open, onClose }) => {
  const { lang, t, n } = useLanguage();
  const [activeId, setActiveId] = useState<number>(2); // Sector 2 Dhaka default

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const sector = WAR_SECTORS.find((s) => s.id === activeId) || WAR_SECTORS[0];

  return (
    <div
      className="fixed inset-0 z-[85] bg-[#0c0d0c]/90 backdrop-blur-xl flex items-center justify-center p-2.5 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t(UI.controls.openSectorMap)}
      onClick={onClose}
      data-no-drag="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl rounded-none bg-[#111211] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92dvh]"
      >
        {/* Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-ink/10 flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-bengalred">
              {t({
                en: 'SECTOR COMMANDERS’ CONFERENCE · JULY 1971',
                bn: 'সেক্টর কমান্ডার সম্মেলন · জুলাই ১৯৭১',
              })}
            </p>
            <h3 className="text-lg sm:text-xl font-display font-semibold text-ink mt-0.5">
              {t(UI.controls.openSectorMap)}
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Stylized Bangladesh SVG Map */}
          <div className="lg:col-span-6 p-3.5 sm:p-5 lg:p-7 flex flex-col items-center justify-center bg-[#0c0d0c]/65 border-b lg:border-b-0 lg:border-r border-ink/10 relative">
            <svg
              viewBox="0 0 420 500"
              className="h-[30dvh] min-h-[210px] w-auto max-w-full sm:h-[36dvh] lg:h-auto lg:w-full lg:max-w-[380px] drop-shadow-[0_12px_36px_rgba(0,106,78,0.28)]"
              role="img"
              aria-label="Stylized schematic map of the 11 Liberation War Sectors of Bangladesh (1971)"
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="48%" r="55%">
                  <stop offset="0%" stopColor="rgba(0,106,78,0.34)" />
                  <stop offset="100%" stopColor="rgba(16,24,19,0.75)" />
                </radialGradient>
              </defs>

              {/* Stylized cartographic grid lines */}
              {[100, 200, 300, 400].map((y) => (
                <line key={`hy-${y}`} x1="12" y1={y} x2="408" y2={y} stroke="rgba(245,245,240,0.04)" strokeDasharray="3 5" />
              ))}
              {[100, 200, 300].map((x) => (
                <line key={`vx-${x}`} x1={x} y1="12" x2={x} y2="488" stroke="rgba(245,245,240,0.04)" strokeDasharray="3 5" />
              ))}

              {/* Authentic stylized silhouette of Bangladesh */}
              <path
                d="M116,42 L138,52 L162,48 L175,66 L160,92 L180,108 L192,135 L230,136 L266,125 L314,132 L344,142 L364,158 L352,188 L354,212 L332,228 L314,220 L298,236 L296,265 L284,284 L298,312 L310,336 L338,325 L354,352 L364,405 L376,456 L354,468 L334,432 L322,395 L298,376 L278,365 L264,394 L236,396 L220,418 L186,426 L154,418 L126,425 L106,408 L98,372 L86,342 L94,306 L74,274 L86,248 L60,218 L48,186 L68,168 L84,152 L78,120 L70,84 L88,58 Z"
                fill="url(#mapGlow)"
                stroke="#006A4E"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Major rivers: Jamuna, Padma, Meghna */}
              <path
                d="M168,94 Q176,162 178,225 T195,286"
                fill="none"
                stroke="rgba(120,210,185,0.28)"
                strokeWidth="2.2"
              />
              <path
                d="M66,204 Q122,238 188,284 T262,366"
                fill="none"
                stroke="rgba(120,210,185,0.28)"
                strokeWidth="2.4"
              />
              <path
                d="M318,162 Q278,224 256,294 T252,382"
                fill="none"
                stroke="rgba(120,210,185,0.25)"
                strokeWidth="2"
              />

              {/* Bay of Bengal label */}
              <text
                x="166"
                y="476"
                fill="rgba(165,165,165,0.45)"
                fontSize="10"
                letterSpacing={lang === 'bn' ? '0.5' : '4'}
                textAnchor="middle"
              >
                {t({ en: 'BAY OF BENGAL', bn: 'বঙ্গোপসাগর' })}
              </text>

              {/* Connecting command pulse line from HQ to active sector */}
              <line
                x1="218"
                y1="274"
                x2={sector.cx}
                y2={sector.cy}
                stroke="rgba(244,42,65,0.45)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {/* 11 Interactive Sector Nodes */}
              {WAR_SECTORS.map((s) => {
                const isAct = s.id === activeId;
                return (
                  <g
                    key={s.id}
                    onClick={() => setActiveId(s.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={t(s.name)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(s.id);
                      }
                    }}
                  >
                    {isAct && (
                      <circle
                        cx={s.cx}
                        cy={s.cy}
                        r={s.r + 7}
                        fill="rgba(244,42,65,0.18)"
                        stroke="#F42A41"
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      cx={s.cx}
                      cy={s.cy}
                      r={isAct ? 16 : 13}
                      fill={isAct ? '#F42A41' : s.id === 10 ? '#113a36' : '#101813'}
                      stroke={isAct ? '#F5F5F0' : '#006A4E'}
                      strokeWidth={isAct ? 2 : 1.5}
                      className="transition-all duration-200"
                    />
                    <text
                      x={s.cx}
                      y={s.cy + 4}
                      textAnchor="middle"
                      fill="#F5F5F0"
                      fontSize="11"
                      fontWeight={isAct ? '700' : '500'}
                      fontFamily="Inter, sans-serif"
                    >
                      {n(s.id)}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="text-[10px] text-ash/75 text-center mt-2">
              {t({
                en: 'Schematic diagram (approximate operational zones). Click any numbered node.',
                bn: 'প্রতীকী মানচিত্র (আনুমানিক রণাঙ্গন এলাকা)। বিস্তারিত জানতে যেকোনো নম্বরে ক্লিক করুন।',
              })}
            </p>
          </div>

          {/* Right Sector Details + Quick Picker */}
          <div className="lg:col-span-6 p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-5 sm:gap-6">
            <div>
              {/* Compact number strip */}
              <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-6">
                {WAR_SECTORS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveId(s.id)}
                    className={`w-9 h-9 sm:w-8 sm:h-8 rounded-none text-xs font-mono transition-all ${
                      s.id === activeId
                        ? 'bg-bengalred text-ink font-bold'
                        : 'bg-slateforest border border-ink/15 text-ash hover:text-ink hover:border-bengalgreen'
                    }`}
                  >
                    {n(s.id)}
                  </button>
                ))}
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-bengalred/15 border border-bengalred/40 text-[10px] uppercase tracking-[0.22em] text-bengalred font-semibold">
                <Compass className="w-3 h-3" />
                {lang === 'bn' ? sector.codeBn : sector.code}
              </span>

              <h4 className="mt-3 text-2xl font-display font-semibold text-ink">
                {t(sector.name)}
              </h4>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="p-3.5 rounded-none bg-[#151615] border border-white/15">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-bengalgreen font-semibold">
                    {t({ en: 'Operational Area', bn: 'অভিযান এলাকা' })}
                  </dt>
                  <dd className="mt-1 text-ink/90 leading-relaxed">{t(sector.area)}</dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-none bg-white/[0.03] border border-ink/10">
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ash font-semibold">
                      {t({ en: 'Sector Headquarters', bn: 'সদর দপ্তর' })}
                    </dt>
                    <dd className="mt-1 text-ink font-medium">{t(sector.hq)}</dd>
                  </div>
                  <div className="p-3.5 rounded-none bg-white/[0.03] border border-ink/10">
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ash font-semibold">
                      {t({ en: 'Command Structure', bn: 'কমান্ডারবৃন্দ' })}
                    </dt>
                    <dd className="mt-1 text-ink/90 text-xs leading-relaxed">
                      {t(sector.commanders)}
                    </dd>
                  </div>
                </div>

                <div className="p-4 rounded-none bg-bengalgreen/10 border border-bengalgreen/35 flex items-start gap-3">
                  <Shield className="w-4 h-4 text-bengalgreen shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">{t(sector.note)}</p>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-ink/10 flex items-center justify-between text-xs text-ash">
              <span>{t({ en: 'C-in-C: Col. (Gen.) M.A.G. Osmani', bn: 'সর্বাধিনায়ক: কর্নেল এম. এ. জি. ওসমানী' })}</span>
              <a
                href="https://en.banglapedia.org/index.php/War_of_Liberation,_The"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-ink/80 hover:text-bengalred transition-colors underline underline-offset-4"
              >
                <span>{t({ en: 'Banglapedia', bn: 'বাংলাপিডিয়া' })}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
