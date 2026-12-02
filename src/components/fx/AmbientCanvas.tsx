import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  hue: 'gold' | 'aether';
}

interface AmbientCanvasProps {
  intensity?: 'calm' | 'mystic';
  followCursor?: boolean;
}

export const AmbientCanvas: React.FC<AmbientCanvasProps> = ({
  intensity = 'mystic',
  followCursor = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = intensity === 'mystic' ? 70 : 35;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      size: 1 + Math.random() * 2.2,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.22 ? 'gold' : 'aether'
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', handleResize);
    if (followCursor) {
      window.addEventListener('mousemove', handleMove);
    }

    let t = 0;
    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      if (followCursor && mouseRef.current.x > 0) {
        const grad = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          10,
          mouseRef.current.x,
          mouseRef.current.y,
          240
        );
        grad.addColorStop(0, 'rgba(232, 196, 118, 0.11)');
        grad.addColorStop(0.5, 'rgba(201, 162, 94, 0.04)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.12;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 2 + p.phase);
        const a = p.alpha * twinkle;
        const r = p.size * 2.6;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        if (p.hue === 'gold') {
          g.addColorStop(0, `rgba(255, 240, 200, ${a.toFixed(3)})`);
          g.addColorStop(0.4, `rgba(232, 196, 118, ${(a * 0.45).toFixed(3)})`);
          g.addColorStop(1, 'rgba(232, 196, 118, 0)');
        } else {
          g.addColorStop(0, `rgba(180, 232, 250, ${a.toFixed(3)})`);
          g.addColorStop(0.4, `rgba(88, 180, 209, ${(a * 0.45).toFixed(3)})`);
          g.addColorStop(1, 'rgba(88, 180, 209, 0)');
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [intensity, followCursor]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-10"
      aria-hidden="true"
    />
  );
};
