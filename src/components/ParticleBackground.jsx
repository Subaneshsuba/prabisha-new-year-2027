import { useEffect, useRef } from 'react';
import { useExperience } from '../context/ExperienceContext';

/**
 * Optimized Canvas golden dust particles with gentle drift & subtle mouse parallax.
 */
export default function ParticleBackground({ density = 52 }) {
  const canvasRef = useRef(null);
  const { reducedMotion } = useExperience();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    let animId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2 };

    const count = reducedMotion
      ? Math.min(18, density)
      : width < 640
        ? Math.min(34, density)
        : density;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.08 - Math.random() * 0.24,
      alpha: 0.22 + Math.random() * 0.58,
      twinkleSpeed: 0.006 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      depth: 0.25 + Math.random() * 0.75,
      hue: Math.random() > 0.22 ? '#FFE2A3' : '#F4C8D5',
    }));

    const onMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let frameTime = 0;
    const draw = () => {
      frameTime += 1;
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.03;
      mouse.y += (mouse.ty - mouse.y) * 0.03;
      const offsetX = (mouse.x - width / 2) * 0.03;
      const offsetY = (mouse.y - height / 2) * 0.03;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const twinkle = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(frameTime * p.twinkleSpeed + p.phase);
        const px = p.x - offsetX * p.depth;
        const py = p.y - offsetY * p.depth;

        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.r > 1.75) {
          ctx.globalAlpha = p.alpha * twinkle * 0.22;
          ctx.beginPath();
          ctx.arc(px, py, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [density, reducedMotion]);

  return <canvas ref={canvasRef} className="canvas-layer canvas-layer--particles" aria-hidden="true" />;
}
