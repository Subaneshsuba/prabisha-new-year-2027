import { useMemo } from 'react';

/**
 * Bespoke 3D CSS Luxury Golden Gift Box.
 * Opens with lid lift, golden radial burst, and outward spark particles.
 */
export default function GiftBox({ opened, onOpen, ariaLabel = 'Open golden gift box' }) {
  const sparks = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 16;
        const dist = 78 + (i % 3) * 32;
        return {
          id: i,
          dx: `${Math.round(Math.cos(angle) * dist)}px`,
          dy: `${Math.round(Math.sin(angle) * dist - 24)}px`,
          delay: `${(i % 4) * 0.04}s`,
          size: i % 2 === 0 ? 6 : 4,
        };
      }),
    [],
  );

  return (
    <button
      type="button"
      className={`gift-stage ${opened ? 'gift-stage--opened' : ''}`}
      onClick={onOpen}
      aria-label={ariaLabel}
      disabled={opened}
    >
      <div className="gift-glow-floor" aria-hidden="true" />
      <div className={`gift-burst-light ${opened ? 'gift-burst-light--active' : ''}`} aria-hidden="true" />

      <div className="gift-spark-particles" aria-hidden="true">
        {sparks.map((s) => (
          <span
            key={s.id}
            style={{
              '--dx': s.dx,
              '--dy': s.dy,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      <div className="gift-3d" aria-hidden="true">
        <div className="gift-base">
          <div className="gift-face gift-face--front" />
          <div className="gift-face gift-face--back" />
          <div className="gift-face gift-face--right" />
          <div className="gift-face gift-face--left" />
          <div className="gift-face gift-face--bottom" />
          <div className="gift-interior-glow" />
        </div>

        <div className="gift-lid">
          <div className="gift-lid-face gift-lid-face--front" />
          <div className="gift-lid-face gift-lid-face--back" />
          <div className="gift-lid-face gift-lid-face--right" />
          <div className="gift-lid-face gift-lid-face--left" />
          <div className="gift-lid-face gift-lid-face--top" />

          <div className="gift-bow">
            <span className="gift-bow__loop gift-bow__loop--left" />
            <span className="gift-bow__loop gift-bow__loop--right" />
            <span className="gift-bow__knot" />
          </div>
        </div>
      </div>
    </button>
  );
}
