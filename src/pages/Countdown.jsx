import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import PageTransition from '../components/PageTransition';
import Fireworks from '../components/Fireworks';
import ChapterNav from '../components/ChapterNav';
import GoldenStar from '../components/GoldenStar';
import { fireGoldenShower, fireGrandSalvo } from '../utils/confetti';

function getRemainingParts(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { done: false, days, hours, minutes, seconds };
}

function pad2(num) {
  return String(num).padStart(2, '0');
}

export default function Countdown() {
  const targetMs = new Date(siteConfig.brand.targetDateISO).getTime();
  const [timeLeft, setTimeLeft] = useState(() => getRemainingParts(targetMs));
  const [previewCelebration, setPreviewCelebration] = useState(false);
  const fireworksRef = useRef(null);
  const firedRef = useRef(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getRemainingParts(targetMs));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [targetMs]);

  const showCelebration = timeLeft.done || previewCelebration;

  useEffect(() => {
    if (showCelebration && !firedRef.current) {
      firedRef.current = true;
      fireGoldenShower();
      fireGrandSalvo();
      fireworksRef.current?.launchSalvo(4);
    }
    if (!showCelebration) {
      firedRef.current = false;
    }
  }, [showCelebration]);

  const units = [
    { key: 'days', label: 'Days', value: pad2(timeLeft.days) },
    { key: 'hours', label: 'Hours', value: pad2(timeLeft.hours) },
    { key: 'minutes', label: 'Minutes', value: pad2(timeLeft.minutes) },
    { key: 'seconds', label: 'Seconds', value: pad2(timeLeft.seconds) },
  ];

  return (
    <PageTransition>
      <Fireworks
        ref={fireworksRef}
        active={showCelebration}
        intensity={showCelebration ? 'grand' : 'normal'}
      />

      <section className="page-section" aria-label="The Cinematic Countdown">
        <div
          className="ambient-orb ambient-orb--gold"
          style={{ width: 520, height: 520, top: '14%', left: '50%', transform: 'translateX(-50%)', opacity: showCelebration ? 0.5 : 0.25 }}
          aria-hidden="true"
        />

        <div className="page-container">
          <span className="eyebrow">{siteConfig.countdown.eyebrow}</span>

          <motion.p
            className="welcome-prelude"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{ marginBottom: 10 }}
          >
            {siteConfig.countdown.prelude}
          </motion.p>

          <AnimatePresence mode="wait">
            {!showCelebration ? (
              <motion.div
                key="live-countdown"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.55 }}
                style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                <div className="countdown-grid" role="timer" aria-live="polite">
                  {units.map((unit) => (
                    <div key={unit.key} className="glass-card countdown-unit">
                      <motion.span
                        key={unit.value}
                        className="countdown-value gold-shimmer-text"
                        initial={{ opacity: 0.45, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                      >
                        {unit.value}
                      </motion.span>
                      <span className="countdown-label">{unit.label}</span>
                    </div>
                  ))}
                </div>

                <p className="subtitle-prose" style={{ marginBottom: 22 }}>
                  {siteConfig.countdown.waitingNote}
                </p>

                <button
                  type="button"
                  className="luxury-btn luxury-btn--ghost luxury-btn--sm"
                  onClick={() => setPreviewCelebration(true)}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <span>{siteConfig.countdown.previewButton}</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="celebration-zero"
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                <GoldenStar size={44} />

                <motion.div
                  className="year-hero-3d"
                  initial={{ scale: 0.72, opacity: 0, y: 24 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                  style={{ marginTop: 12 }}
                >
                  {siteConfig.countdown.celebrationYear}
                </motion.div>

                <div className="ornament-divider" aria-hidden="true">
                  <span />
                  <i className="ornament-diamond" />
                  <span />
                </div>

                <h1 className="display-title gold-text" style={{ marginBottom: 10 }}>
                  {siteConfig.countdown.celebrationHeading}
                </h1>

                <h2 className="serif-title rose-gold-text" style={{ marginBottom: 14 }}>
                  {siteConfig.countdown.celebrationName}
                </h2>

                <p className="subtitle-prose" style={{ marginBottom: 22 }}>
                  {siteConfig.countdown.celebrationNote}
                </p>

                {!timeLeft.done && (
                  <button
                    type="button"
                    className="luxury-btn luxury-btn--ghost luxury-btn--sm"
                    onClick={() => setPreviewCelebration(false)}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>{siteConfig.countdown.backToLiveButton}</span>
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <ChapterNav
            prevPath="/"
            nextPath="/celebration"
            nextLabel={siteConfig.countdown.nextCta}
            chapterIndex={1}
            solidNext={showCelebration}
          />
        </div>
      </section>
    </PageTransition>
  );
}
