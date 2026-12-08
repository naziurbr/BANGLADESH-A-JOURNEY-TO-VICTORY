import React from 'react';
import type { SceneTone } from '../i18n/types';

interface DragScrubberProps {
  /** Current signed scrub value [-1..1] */
  scrub: number;
  isDragging: boolean;
  label: string;
  secondaryLabel?: string;
  tone: SceneTone;
  variant: 'opening' | 'story';
  onStartDrag: (e: React.PointerEvent) => void;
  onClickAdvance: () => void;
  isLastBeat?: boolean;
}

/**
 * Signature single-gesture concentric red target dot mounted on a delicate hairline track.
 * Drag downward to smoothly push the camera and melt into the next illustrated beat,
 * drag upward to return, or simply click/tap for an accessible instant advance.
 */
export const DragScrubber: React.FC<DragScrubberProps> = ({
  scrub,
  isDragging,
  label,
  secondaryLabel,
  tone,
  variant,
  onStartDrag,
  onClickAdvance,
  isLastBeat = false,
}) => {
  const isLight = tone === 'light';
  const offsetPx = Math.max(-28, Math.min(54, scrub * 54));

  if (variant === 'opening') {
    return (
      <div
        className="pointer-events-auto flex flex-col items-center select-none"
        data-no-drag="false"
      >
        <button
          type="button"
          onPointerDown={onStartDrag}
          onClick={(e) => {
            // Only advance on clean click (not after a drag)
            if (Math.abs(scrub) < 0.08) {
              e.stopPropagation();
              onClickAdvance();
            }
          }}
          data-cursor="DRAG"
          aria-label={label}
          className="group relative flex flex-col items-center focus-visible:outline-none"
        >
          {/* Animated concentric red target dot */}
          <div
            className="relative flex h-14 w-14 items-center justify-center"
            style={{
              transform: `translate3d(0, ${offsetPx}px, 0)`,
              transition: isDragging ? 'none' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Outer ripple pulse */}
            <span
              className="target-ripple absolute h-11 w-11 rounded-full border border-[#F42A41]/60"
              aria-hidden="true"
            />
            {/* Secondary hairline ring */}
            <span
              className={`absolute rounded-full border transition-all duration-300 ${
                isDragging
                  ? 'h-12 w-12 border-[#F42A41] bg-[#F42A41]/15'
                  : 'h-10 w-10 border-[#F42A41]/55 bg-[#F42A41]/10 group-hover:scale-110 group-hover:border-[#F42A41]'
              }`}
              aria-hidden="true"
            />
            {/* Core glowing crimson dot */}
            <span
              className={`relative h-2.5 w-2.5 rounded-full bg-[#F42A41] shadow-[0_0_16px_rgba(244,42,65,0.95)] transition-transform duration-200 ${
                isDragging ? 'scale-125' : 'group-hover:scale-110'
              }`}
              aria-hidden="true"
            />
          </div>

          {/* Hairline vertical guide extending straight downward to the edge */}
          <span
            className="block w-px bg-gradient-to-b from-[#F42A41]/80 via-[#F42A41]/35 to-transparent transition-all duration-300"
            style={{ height: `${Math.max(24, 72 - offsetPx * 0.7)}px` }}
            aria-hidden="true"
          />
        </button>

        <div className="mt-1.5 text-center pointer-events-none">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5F5F0]/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
            {label}
          </p>
          {secondaryLabel && (
            <p className="mt-0.5 text-[11px] text-[#F5F5F0]/65 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              {secondaryLabel}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Story mode: razor-minimal red concentric target dot & vertical hairline at bottom-center (or subtle on last beat)
  return (
    <div className="pointer-events-auto flex flex-col items-center select-none">
      <button
        type="button"
        onPointerDown={onStartDrag}
        onClick={(e) => {
          if (Math.abs(scrub) < 0.08) {
            e.stopPropagation();
            onClickAdvance();
          }
        }}
        data-cursor={isLastBeat ? 'OPEN' : 'DRAG'}
        aria-label={label}
        className="group relative flex flex-col items-center focus-visible:outline-none"
      >
        <span
          className={`mb-1.5 text-[9px] font-medium uppercase tracking-[0.26em] transition-opacity duration-300 ${
            isLight
              ? 'text-[#151614]/65 group-hover:text-[#151614]'
              : 'text-[#F5F5F0]/55 group-hover:text-[#F5F5F0]'
          }`}
        >
          {label}
        </span>

        {/* Thin upper rail */}
        <span
          className="block h-3.5 w-px bg-[#F42A41]/30"
          aria-hidden="true"
        />

        {/* Movable concentric red dot */}
        <div
          className="relative flex h-11 w-11 items-center justify-center"
          style={{
            transform: `translate3d(0, ${offsetPx * 0.6}px, 0)`,
            transition: isDragging ? 'none' : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span
            className="target-ripple absolute h-9 w-9 rounded-full border border-[#F42A41]/55"
            aria-hidden="true"
          />
          <span
            className={`absolute rounded-full border transition-all duration-200 ${
              isDragging
                ? 'h-10 w-10 border-[#F42A41] bg-[#F42A41]/20'
                : 'h-8 w-8 border-[#F42A41]/60 bg-[#F42A41]/10 group-hover:scale-110 group-hover:border-[#F42A41]'
            }`}
            aria-hidden="true"
          />
          <span
            className="relative h-2 w-2 rounded-full bg-[#F42A41] shadow-[0_0_12px_rgba(244,42,65,0.9)]"
            aria-hidden="true"
          />
        </div>

        {/* Lower vertical line running toward bottom frame */}
        <span
          className="block w-px bg-gradient-to-b from-[#F42A41]/75 to-transparent"
          style={{ height: `${Math.max(14, 34 - offsetPx * 0.45)}px` }}
          aria-hidden="true"
        />
      </button>
    </div>
  );
};
