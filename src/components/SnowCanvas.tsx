import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  r: number;
  s: number;
  gold: boolean;
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const flakeCount = width < 768 ? 30 : 48;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (width < 768 ? 1.8 : 2) + Math.random() * (width < 768 ? 2.2 : 2.8),
      s: 0.5 + Math.random() * (width < 768 ? 0.9 : 1.1),
      gold: i % 3 === 0,
    }));

    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.fillStyle = f.gold
          ? 'rgba(238, 193, 75, 0.55)'
          : 'rgba(255, 255, 255, 0.75)';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        f.y += f.s;
        f.x += Math.sin(f.y * 0.012) * 0.4;
        if (f.y > height) {
          f.y = -5;
          f.x = Math.random() * width;
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="snow-canvas"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50 w-full h-full motion-reduce:hidden"
    />
  );
}
