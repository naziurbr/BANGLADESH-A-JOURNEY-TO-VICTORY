import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface CustomCursorProps {
  disabled?: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ disabled = false }) => {
  const { isBn } = useLanguage();
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [variant, setVariant] = useState<'default' | 'action' | 'drag' | 'dragging'>('default');

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100, rx: -100, ry: -100 });

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      document.body.classList.remove('has-custom-cursor');
      setActive(false);
      return;
    }

    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;

    setActive(true);
    document.body.classList.add('has-custom-cursor');

    const mapLabel = (raw: string | null) => {
      if (!raw) return '';
      if (!isBn) return raw;
      switch (raw) {
        case 'DRAG':
          return 'টানুন';
        case 'OPEN':
          return 'খুলুন';
        case 'VIEW':
          return 'দেখুন';
        case 'EXPLORE':
          return 'ঘুরুন';
        case 'SLIDE':
          return 'স্লাইড';
        default:
          return raw;
      }
    };

    const updateFromPoint = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      if (!el) {
        setVariant('default');
        setLabel('');
        return;
      }

      const inModalOrNoDrag = Boolean(el.closest('[data-no-drag="true"], [role="dialog"]'));
      const interactive = el.closest('button, a, input, textarea, select, [role="button"]') as HTMLElement | null;
      const explicitNonDragTag = el.closest('[data-cursor]:not([data-cursor="DRAG"])') as HTMLElement | null;
      const dragZone = !inModalOrNoDrag ? (el.closest('[data-cursor="DRAG"]') as HTMLElement | null) : null;

      if (explicitNonDragTag) {
        const mode = explicitNonDragTag.getAttribute('data-cursor') || '';
        setVariant('action');
        setLabel(mapLabel(mode));
      } else if (interactive) {
        setVariant('action');
        setLabel('');
      } else if (dragZone) {
        setVariant((v) => (v === 'dragging' ? 'dragging' : 'drag'));
        setLabel(mapLabel('DRAG'));
      } else {
        setVariant('default');
        setLabel('');
      }
    };

    const onMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      updateFromPoint(e.clientX, e.clientY);
    };

    let timerId: number | null = null;
    const onDown = () => {
      setVariant((v) => (v === 'drag' ? 'dragging' : v));
    };
    const onUp = () => {
      if (timerId !== null) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => updateFromPoint(posRef.current.x, posRef.current.y), 60);
    };
    const onHashOrClick = () => {
      if (timerId !== null) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => updateFromPoint(posRef.current.x, posRef.current.y), 120);
    };
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };
    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';
    };

    // Immediately refresh cursor label if language changed while cursor stayed still
    if (posRef.current.x >= 0 && posRef.current.y >= 0) {
      updateFromPoint(posRef.current.x, posRef.current.y);
    }

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('hashchange', onHashOrClick);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    let rafId = 0;
    const render = () => {
      const p = posRef.current;
      p.rx += (p.x - p.rx) * 0.16;
      p.ry += (p.y - p.ry) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('hashchange', onHashOrClick);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [disabled, isBn]);

  if (!active) return null;

  const isExpanded = Boolean(label) || variant === 'drag' || variant === 'dragging';

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[100] pointer-events-none rounded-full transition-[width,height,background-color] duration-200 ${
          variant === 'dragging'
            ? 'w-2 h-2 bg-bengalred'
            : variant === 'action' && !label
            ? 'w-2.5 h-2.5 bg-bengalred'
            : label
            ? 'w-1.5 h-1.5 bg-transparent'
            : 'w-1.5 h-1.5 bg-ink'
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[99] pointer-events-none flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-cinema ${
          variant === 'dragging'
            ? 'w-16 h-16 border-bengalred bg-bengalred/15 scale-90'
            : isExpanded
            ? 'w-[70px] h-[70px] border-ink/55 bg-void/45 backdrop-blur-sm'
            : variant === 'action'
            ? 'w-10 h-10 border-bengalred/80 bg-bengalred/10'
            : 'w-8 h-8 border-ink/30'
        }`}
      >
        {label && (
          <span className="text-[9px] font-semibold tracking-[0.22em] text-ink uppercase select-none">
            {label}
          </span>
        )}
      </div>
    </>
  );
};
