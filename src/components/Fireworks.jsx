import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useExperience } from '../context/ExperienceContext';

const PALETTES = [
  ['#FFE2A3', '#D6B477', '#FFFFFF'],
  ['#F4C8D5', '#B76E79', '#FFE2A3'],
  ['#FFF4D4', '#E8B872', '#D6B477'],
  ['#FFFFFF', '#FFE2A3', '#F4C8D5'],
];

/**
 * High-DPI Canvas fireworks engine with realistic ballistic physics,
 * glowing trails, chrysanthemum & ring bursts, and golden willow sparklers.
 */
const Fireworks = forwardRef(function Fireworks({ intensity = 'normal', active = true }, ref) {
  const canvasRef = useRef(null);
  const { reducedMotion } = useExperience();
  const engineRef = useRef({ spawnBurst: () => {} });

  useImperativeHandle(ref, () => ({
    launchSalvo(count = 3) {
      for (let i = 0; i < count; i += 1) {
        window.setTimeout(() => {
          engineRef.current.spawnBurst(
            0.18 + Math.random() * 0.64,
            0.18 + Math.random() * 0.34,
          );
        }, i * 240);
      }
    },
  }));

  useEffect(() => {
    if (!active || reducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const rockets = [];
    const sparks = [];
    const maxSparks = intensity === 'grand' ? 420 : intensity === 'medium' ? 280 : 180;
    const intervalMs = intensity === 'grand' ? 780 : intensity === 'medium' ? 1280 : 1950;

    const createBurst = (x, y) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const isRing = Math.random() < 0.25;
      const baseCount = width < 640 ? 44 : intensity === 'grand' ? 74 : 56;
      const available = Math.max(0, maxSparks - sparks.length);
      const count = Math.min(baseCount, available);

      for (let i = 0; i < count; i += 1) {
        const angle = isRing
          ? (Math.PI * 2 * i) / Math.max(1, count)
          : Math.random() * Math.PI * 2;
        const speed = isRing
          ? 2.8 + Math.random() * 0.7
          : 0.9 + Math.random() * (intensity === 'grand' ? 4.8 : 3.9);
        const color = palette[Math.floor(Math.random() * palette.length)];

        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.0085 + Math.random() * 0.011,
          color,
          size: 1.4 + Math.random() * 1.9,
          gravity: isRing ? 0.025 : 0.042,
          drag: 0.978,
        });
      }
    };

    const launchRocket = (normX, normTargetY) => {
      const x = (normX ?? 0.14 + Math.random() * 0.72) * width;
      const targetY = (normTargetY ?? 0.14 + Math.random() * 0.36) * height;
      const color = PALETTES[Math.floor(Math.random() * PALETTES.length)][0];
      rockets.push({
        x,
        y: height + 10,
        px: x,
        py: height + 10,
        targetY,
        vy: -(6.8 + Math.random() * 3.1),
        vx: (Math.random() - 0.5) * 1.2,
        color,
      });
    };

    engineRef.current.spawnBurst = (normX, normY) => {
      createBurst(normX * width, normY * height);
    };

    // Opening visual delight
    createBurst(width * 0.3, height * 0.28);
    window.setTimeout(() => createBurst(width * 0.7, height * 0.24), 380);

    let lastLaunch = performance.now();
    let animId = null;

    const tick = (now) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      if (now - lastLaunch > intervalMs + Math.random() * 480) {
        launchRocket();
        if (intensity === 'grand' && Math.random() > 0.45) {
          launchRocket();
        }
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.px = r.x;
        r.py = r.y;
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.045;

        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        if (r.y <= r.targetY || r.vy >= -0.6) {
          createBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= s.drag;
        s.vy *= s.drag;
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.globalAlpha = Math.max(0, s.life * 0.9);
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        if (s.life > 0.55) {
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = s.life * 0.55;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [active, intensity, reducedMotion]);

  if (!active || reducedMotion) return null;
  return <canvas ref={canvasRef} className="canvas-layer canvas-layer--fireworks" aria-hidden="true" />;
});

export default Fireworks;
