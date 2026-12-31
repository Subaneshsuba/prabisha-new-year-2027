import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import PageTransition from '../components/PageTransition';
import Fireworks from '../components/Fireworks';
import FloatingPetals from '../components/FloatingPetals';
import ChapterNav from '../components/ChapterNav';
import GoldenStar from '../components/GoldenStar';
import { fireGoldBurst, fireGrandSalvo } from '../utils/confetti';

export default function Celebration() {
  const fireworksRef = useRef(null);

  useEffect(() => {
    const t = window.setTimeout(() => {
      fireGoldBurst({ origin: { x: 0.5, y: 0.36 }, particleCount: 70, spread: 95 });
    }, 350);
    return () => window.clearTimeout(t);
  }, []);

  const handleLaunch = () => {
    fireworksRef.current?.launchSalvo(4);
    fireGrandSalvo();
  };

  return (
    <PageTransition>
      <Fireworks ref={fireworksRef} active intensity="grand" />
      <FloatingPetals count={12} />

      <section className="page-section" aria-label="A Grand Celebration">
        <div
          className="ambient-orb ambient-orb--gold"
          style={{ width: 520, height: 520, top: '8%', left: '50%', transform: 'translateX(-50%)', opacity: 0.38 }}
          aria-hidden="true"
        />
        <div
          className="ambient-orb ambient-orb--rose"
          style={{ width: 380, height: 380, bottom: '10%', right: '10%', opacity: 0.3 }}
          aria-hidden="true"
        />

        <div className="page-container">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{ marginBottom: 14 }}
          >
            <GoldenStar size={50} />
          </motion.div>

          <span className="eyebrow">{siteConfig.celebration.eyebrow}</span>

          <motion.h1
            className="display-title gold-shimmer-text"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: 14 }}
          >
            {siteConfig.celebration.heading}
          </motion.h1>

          <motion.p
            className="serif-title rose-gold-text"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.75 }}
            style={{ fontSize: 'clamp(1.2rem, 2.8vw, 1.85rem)', marginBottom: 12 }}
          >
            {siteConfig.celebration.dedication}
          </motion.p>

          <div className="ornament-divider" aria-hidden="true">
            <span />
            <i className="ornament-diamond" />
            <span />
          </div>

          <motion.p
            className="subtitle-prose"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}
          >
            {siteConfig.celebration.subtitle}
          </motion.p>

          <motion.div
            className="celebration-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
          >
            {siteConfig.celebration.highlights.map((item) => (
              <div key={item.label} className="glass-card celebration-stat">
                <div className="celebration-stat__val">{item.value}</div>
                <div className="celebration-stat__label">{item.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            style={{ marginTop: 26 }}
          >
            <button type="button" className="luxury-btn" onClick={handleLaunch}>
              <Sparkles size={15} aria-hidden="true" />
              <span>{siteConfig.celebration.launchBurstLabel}</span>
            </button>
          </motion.div>

          <ChapterNav
            prevPath="/countdown"
            nextPath="/message"
            nextLabel={siteConfig.celebration.nextCta}
            chapterIndex={2}
            solidNext
          />
        </div>
      </section>
    </PageTransition>
  );
}
