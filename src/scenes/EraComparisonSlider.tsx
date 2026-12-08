import React, { useState, useRef } from 'react';
import { MoveHorizontal, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI } from '../i18n/ui';

interface EraComparisonSliderProps {
  open: boolean;
  onClose: () => void;
}

export const EraComparisonSlider: React.FC<EraComparisonSliderProps> = ({ open, onClose }) => {
  const { t } = useLanguage();
  const [pos, setPos] = useState(52); // percentage
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  if (!open) return null;

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, next)));
  };

  return (
    <div
      className="fixed inset-0 z-[85] bg-[#0c0d0c]/90 backdrop-blur-xl flex items-center justify-center p-2.5 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={t(UI.controls.compareEras)}
      onClick={onClose}
      data-no-drag="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-none bg-[#111211] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.92)] overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-ink/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-bengalgreen font-semibold">
              {t({ en: 'THEN & NOW · LIVING MEMORY', bn: 'সেকাল ও একাল · জীবন্ত উত্তরাধিকার' })}
            </p>
            <h3 className="text-lg font-display font-semibold text-ink">
              {t(UI.controls.compareEras)}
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

        {/* Comparison Viewport */}
        <div
          ref={containerRef}
          data-cursor="SLIDE"
          onPointerDown={(e) => {
            dragging.current = true;
            updateFromClientX(e.clientX);
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // ignore
            }
          }}
          onPointerMove={(e) => {
            if (!dragging.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          className="relative aspect-[16/9] w-full overflow-hidden select-none touch-none bg-transparent"
        >
          {/* RIGHT (Base): Modern Bangladesh Dawn Color */}
          <img
            src="/images/scenes/ch06-legacy.jpg"
            alt={t({
              en: 'Modern Bangladesh illuminated at emerald dawn',
              bn: 'ভোরের আলোয় রঙিন আধুনিক বাংলাদেশ',
            })}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
          <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-none bg-bengalgreen/85 backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.2em] text-ink border border-ink/20">
            {t({ en: 'TODAY · MODERN BANGLADESH', bn: 'আজ · আধুনিক বাংলাদেশ' })}
          </span>

          {/* LEFT (Clipped): 1971 Archival Monochrome Victory Photo */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src="/images/archive/surrender-1971.jpg"
              alt={t({
                en: '16 December 1971 archival monochrome photograph of the surrender signing in Dhaka',
                bn: '১৬ ডিসেম্বর ১৯৭১ ঢাকায় আত্মসমর্পণ স্বাক্ষরের সাদা-কালো ঐতিহাসিক আলোকচিত্র',
              })}
              className="w-full h-full object-cover grayscale contrast-115 brightness-90"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/65 via-transparent to-void/30" />
            <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-none bg-[#0c0d0c]/85 backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.2em] text-ink border border-ink/20">
              {t({ en: '16 DEC 1971 · ARCHIVAL', bn: '১৬ ডিসেম্বর ১৯৭১ · আর্কাইভ' })}
            </span>
          </div>

          {/* Vertical Divider Line + Handle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-ink shadow-[0_0_16px_rgba(244,42,65,0.85)] pointer-events-none"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-bengalred border-2 border-ink flex items-center justify-center shadow-[0_8px_28px_rgba(0,0,0,0.7)]">
              <MoveHorizontal className="w-5 h-5 text-ink" />
            </div>
          </div>
        </div>

        {/* Accessible keyboard range input + caption */}
        <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0c0d0c]/60 border-t border-ink/10">
          <p className="text-xs text-ash">
            {t({
              en: 'Drag across the frame to bridge December 1971 and contemporary Bangladesh.',
              bn: '১৯৭১ সালের ডিসেম্বর থেকে আজকের বাংলাদেশের পথচলা দেখতে স্লাইডারটি ডানে-বামে টানুন।',
            })}
          </p>
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label={t(UI.controls.compareEras)}
            className="w-full sm:w-44 h-1.5 rounded-none appearance-none bg-mutedgreen accent-[#F42A41]"
          />
        </div>
      </div>
    </div>
  );
};
