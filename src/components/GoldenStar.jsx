import { motion } from 'framer-motion';

/**
 * Bespoke luminous four-point golden star with subtle radiant aura.
 */
export default function GoldenStar({ size = 56, className = '', pulse = true }) {
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          position: 'absolute',
          inset: -size * 0.45,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,226,163,0.42) 0%, rgba(214,180,119,0.14) 40%, transparent 72%)',
          filter: 'blur(8px)',
          animation: pulse ? 'pulseGlow 3.6s ease-in-out infinite' : 'none',
        }}
      />
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={pulse ? 'golden-star-animated' : ''}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <defs>
          <linearGradient id="goldStarGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF7DF" />
            <stop offset="45%" stopColor="#FFE2A3" />
            <stop offset="78%" stopColor="#D6B477" />
            <stop offset="100%" stopColor="#B76E79" />
          </linearGradient>
        </defs>
        <path
          d="M32 3L37.2 26.8L61 32L37.2 37.2L32 61L26.8 37.2L3 32L26.8 26.8L32 3Z"
          fill="url(#goldStarGrad)"
        />
        <path
          d="M32 14L34.4 29.6L50 32L34.4 34.4L32 50L29.6 34.4L14 32L29.6 29.6L32 14Z"
          fill="#FFFFFF"
          fillOpacity="0.82"
        />
      </motion.svg>
    </div>
  );
}
