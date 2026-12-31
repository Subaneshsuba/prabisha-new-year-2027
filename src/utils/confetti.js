import confetti from 'canvas-confetti';

const LUXURY_COLORS = ['#D6B477', '#FFE2A3', '#B76E79', '#F4C8D5', '#FFFFFF'];

/**
 * Fires a graceful champagne-gold confetti burst from a specific screen origin.
 */
export function fireGoldBurst({
  origin = { x: 0.5, y: 0.5 },
  particleCount = 65,
  spread = 70,
  startVelocity = 34,
  scalar = 0.95,
} = {}) {
  confetti({
    origin,
    particleCount,
    spread,
    startVelocity,
    scalar,
    ticks: 210,
    gravity: 0.72,
    drift: 0.05,
    colors: LUXURY_COLORS,
    shapes: ['circle', 'square'],
    disableForReducedMotion: true,
    zIndex: 45,
  });
}

/**
 * Dual champagne-ribbon cannons from left and right edges.
 */
export function fireGrandSalvo() {
  const end = Date.now() + 1400;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 62,
      spread: 56,
      startVelocity: 48,
      origin: { x: 0, y: 0.68 },
      colors: LUXURY_COLORS,
      ticks: 220,
      gravity: 0.78,
      disableForReducedMotion: true,
      zIndex: 45,
    });
    confetti({
      particleCount: 4,
      angle: 118,
      spread: 56,
      startVelocity: 48,
      origin: { x: 1, y: 0.68 },
      colors: LUXURY_COLORS,
      ticks: 220,
      gravity: 0.78,
      disableForReducedMotion: true,
      zIndex: 45,
    });

    if (Date.now() < end) {
      window.requestAnimationFrame(frame);
    }
  };

  window.requestAnimationFrame(frame);
}

/**
 * Soft celebratory shower for midnight / finale moments.
 */
export function fireGoldenShower() {
  fireGoldBurst({ origin: { x: 0.5, y: 0.42 }, particleCount: 90, spread: 105, startVelocity: 40 });
  window.setTimeout(() => {
    fireGoldBurst({ origin: { x: 0.25, y: 0.5 }, particleCount: 50, spread: 80, startVelocity: 32 });
    fireGoldBurst({ origin: { x: 0.75, y: 0.5 }, particleCount: 50, spread: 80, startVelocity: 32 });
  }, 320);
}
