import React, { useEffect, useRef } from 'react';

type ParticleMood = 'fireflies' | 'rain' | 'embers' | 'memorial' | 'victory' | 'dawn';

interface AtmosphericParticlesProps {
  mood: ParticleMood;
  reducedMotion?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
  length?: number;
}

export const AtmosphericParticles: React.FC<AtmosphericParticlesProps> = ({
  mood,
  reducedMotion = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobile = width < 768;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const countMap: Record<ParticleMood, number> = {
      fireflies: isMobile ? 22 : 48,
      rain: isMobile ? 42 : 95,
      embers: isMobile ? 26 : 56,
      memorial: isMobile ? 20 : 44,
      victory: isMobile ? 38 : 88,
      dawn: isMobile ? 22 : 46,
    };

    const count = countMap[mood];
    const particles: Particle[] = [];

    const spawn = (randomY = true): Particle => {
      const x = Math.random() * width;
      const y = randomY ? Math.random() * height : mood === 'rain' ? -20 : height + 20;

      if (mood === 'rain') {
        return {
          x,
          y,
          vx: -1.6 - Math.random() * 1.1,
          vy: 10 + Math.random() * 8,
          size: 0.9,
          length: 14 + Math.random() * 18,
          alpha: 0.08 + Math.random() * 0.14,
          phase: Math.random() * Math.PI * 2,
          color: '220, 232, 226',
        };
      }

      if (mood === 'embers') {
        const isRed = Math.random() > 0.35;
        return {
          x,
          y,
          vx: 0.35 + (Math.random() - 0.3) * 0.9,
          vy: -(0.45 + Math.random() * 1.15),
          size: 1.2 + Math.random() * 2.2,
          alpha: 0.25 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          color: isRed ? '244, 42, 65' : '255, 168, 92',
        };
      }

      if (mood === 'memorial') {
        return {
          x,
          y,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -(0.18 + Math.random() * 0.42),
          size: 1.1 + Math.random() * 2.0,
          alpha: 0.18 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() > 0.85 ? '244, 42, 65' : '255, 226, 178',
        };
      }

      if (mood === 'victory') {
        const roll = Math.random();
        const color = roll < 0.48 ? '244, 42, 65' : roll < 0.9 ? '0, 168, 122' : '245, 245, 240';
        return {
          x,
          y,
          vx: (Math.random() - 0.5) * 0.65,
          vy: -(0.35 + Math.random() * 0.95),
          size: 1.4 + Math.random() * 2.9,
          alpha: 0.28 + Math.random() * 0.62,
          phase: Math.random() * Math.PI * 2,
          color,
        };
      }

      if (mood === 'dawn') {
        return {
          x,
          y,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.12 + Math.random() * 0.35),
          size: 1.1 + Math.random() * 2.1,
          alpha: 0.14 + Math.random() * 0.36,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() > 0.65 ? '110, 224, 185' : '245, 245, 240',
        };
      }

      // fireflies (Chapter 01)
      return {
        x,
        y: randomY ? height * (0.35 + Math.random() * 0.62) : height + 10,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.24 - 0.05,
        size: 1.3 + Math.random() * 2.1,
        alpha: 0.2 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.2 ? '236, 222, 146' : '112, 214, 174',
      };
    };

    for (let i = 0; i < count; i++) particles.push(spawn(true));

    let rafId = 0;
    let time = 0;

    const draw = () => {
      time += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + (mood !== 'rain' ? Math.sin(time + p.phase) * 0.22 : 0);
        p.y += p.vy;

        if (mood === 'rain') {
          ctx.strokeStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.4, p.y + (p.length || 16));
          ctx.stroke();

          if (p.y > height + 30 || p.x < -30) {
            particles[i] = spawn(false);
          }
        } else {
          const twinkle = 0.55 + 0.45 * Math.sin(time * 2.2 + p.phase);
          const a = p.alpha * twinkle;

          // Soft halo
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.8);
          grad.addColorStop(0, `rgba(${p.color}, ${a})`);
          grad.addColorStop(0.45, `rgba(${p.color}, ${a * 0.35})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.8, 0, Math.PI * 2);
          ctx.fill();

          if (p.y < -30 || p.y > height + 40 || p.x < -40 || p.x > width + 40) {
            particles[i] = spawn(false);
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mood, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
