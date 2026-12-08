import { useRef, useState, useEffect, useCallback } from 'react';

interface DragExploreOptions {
  maxX?: number; // max normalized offset in vw-percentage units (e.g. 11)
  maxY?: number; // max normalized offset in vh-percentage units (e.g. 6)
  parallaxStrength?: number;
  disabled?: boolean;
  resetKey?: string | number;
  onSwipeNext?: () => void;
  onSwipePrev?: () => void;
}

export interface DragOffset {
  x: number; // smoothed -maxX .. +maxX
  y: number; // smoothed -maxY .. +maxY
  pointerX: number; // normalized -1 .. 1
  pointerY: number; // normalized -1 .. 1
}

export function useDragExplore({
  maxX = 10,
  maxY = 5.5,
  parallaxStrength = 1.8,
  disabled = false,
  resetKey,
  onSwipeNext,
  onSwipePrev,
}: DragExploreOptions) {
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState<DragOffset>({ x: 0, y: 0, pointerX: 0, pointerY: 0 });

  const targetRef = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const currentRef = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const dragState = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    startTime: 0,
    movedDist: 0,
    isTouch: false,
  });

  // Reset gently on chapter change
  useEffect(() => {
    targetRef.current.x = 0;
    targetRef.current.y = 0;
  }, [resetKey]);

  // Smooth damped animation loop
  useEffect(() => {
    if (disabled) {
      setOffset({ x: 0, y: 0, pointerX: 0, pointerY: 0 });
      return;
    }

    let rafId = 0;
    const tick = () => {
      const t = targetRef.current;
      const c = currentRef.current;
      const ease = dragState.current.active ? 0.16 : 0.065;

      c.x += (t.x + t.px * -parallaxStrength - c.x) * ease;
      c.y += (t.y + t.py * -(parallaxStrength * 0.55) - c.y) * ease;
      c.px += (t.px - c.px) * 0.08;
      c.py += (t.py - c.py) * 0.08;

      setOffset((prev) => {
        if (
          Math.abs(prev.x - c.x) < 0.008 &&
          Math.abs(prev.y - c.y) < 0.008 &&
          Math.abs(prev.pointerX - c.px) < 0.005 &&
          Math.abs(prev.pointerY - c.py) < 0.005
        ) {
          return prev;
        }
        return { x: c.x, y: c.y, pointerX: c.px, pointerY: c.py };
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [disabled, parallaxStrength]);

  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (disabled) return;
      const targetEl = e.target as HTMLElement;
      if (targetEl.closest('button, a, input, textarea, [data-no-drag="true"]')) return;

      dragState.current = {
        active: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        startTime: performance.now(),
        movedDist: 0,
        isTouch: e.pointerType === 'touch',
      };
      setIsDragging(true);
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {
        // ignore if unsupported
      }
    },
    [disabled]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (disabled) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;

      if (e.pointerType !== 'touch') {
        targetRef.current.px = (e.clientX / w) * 2 - 1;
        targetRef.current.py = (e.clientY / h) * 2 - 1;
      }

      if (!dragState.current.active) return;

      const dx = e.clientX - dragState.current.lastX;
      const dy = e.clientY - dragState.current.lastY;
      dragState.current.lastX = e.clientX;
      dragState.current.lastY = e.clientY;
      dragState.current.movedDist += Math.hypot(dx, dy);

      const scaleX = (dx / w) * 32;
      const scaleY = (dy / h) * 24;

      targetRef.current.x = clamp(targetRef.current.x + scaleX, -maxX, maxX);
      targetRef.current.y = clamp(targetRef.current.y + scaleY, -maxY, maxY);
    },
    [disabled, maxX, maxY]
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!dragState.current.active) return;
      const dt = performance.now() - dragState.current.startTime;
      const totalDy = e.clientY - dragState.current.startY;
      const totalDx = e.clientX - dragState.current.startX;

      // Mobile vertical swipe fast gesture for chapter switching
      if (dragState.current.isTouch && dt < 420 && Math.abs(totalDy) > 75 && Math.abs(totalDy) > Math.abs(totalDx) * 1.4) {
        if (totalDy < 0) {
          onSwipeNext?.();
        } else {
          onSwipePrev?.();
        }
      }

      dragState.current.active = false;
      setIsDragging(false);
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    },
    [onSwipeNext, onSwipePrev]
  );

  const recenter = useCallback(() => {
    targetRef.current.x = 0;
    targetRef.current.y = 0;
  }, []);

  return {
    offset,
    isDragging,
    recenter,
    wasDragged: () => dragState.current.movedDist > 8,
    bind: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}
