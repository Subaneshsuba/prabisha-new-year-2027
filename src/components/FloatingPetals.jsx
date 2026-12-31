import { useMemo } from 'react';
import { useExperience } from '../context/ExperienceContext';

/**
 * Delicate drifting blush & rose-gold petals (lightweight CSS/SVG).
 */
export default function FloatingPetals({ count = 14 }) {
  const { reducedMotion } = useExperience();

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => {
        const size = 14 + (idx % 5) * 4;
        return {
          id: idx,
          left: `${(idx * 100) / count + ((idx * 7) % 9)}%`,
          size,
          delay: `${(idx * 1.15) % 14}s`,
          duration: `${13 + (idx % 6) * 2.4}s`,
          drift: `${(idx % 2 === 0 ? 1 : -1) * (28 + (idx % 4) * 18)}px`,
          opacity: (0.28 + (idx % 4) * 0.12).toFixed(2),
          blur: idx % 5 === 0 ? 'blur(1px)' : 'none',
          tint: idx % 3 === 0 ? '#D6B477' : idx % 2 === 0 ? '#F4C8D5' : '#B76E79',
        };
      }),
    [count],
  );

  if (reducedMotion) return null;

  return (
    <div className="petals-layer" aria-hidden="true">
      {petals.map((p) => (
        <svg
          key={p.id}
          className="rose-petal"
          width={p.size}
          height={p.size * 1.25}
          viewBox="0 0 24 30"
          style={{
            left: p.left,
            filter: p.blur,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--petal-drift': p.drift,
            '--petal-opacity': p.opacity,
          }}
        >
          <path
            d="M12 2C18 6 22 13 18 22C15 26 12 28 12 28C12 28 9 26 6 22C2 13 6 6 12 2Z"
            fill={p.tint}
            fillOpacity="0.62"
          />
          <path
            d="M12 5C14.5 9 16 14 14 21"
            stroke="#FFF4E0"
            strokeOpacity="0.28"
            strokeWidth="0.9"
            fill="none"
          />
        </svg>
      ))}
    </div>
  );
}
