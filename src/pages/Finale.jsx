import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';
import PageTransition from '../components/PageTransition';
import Fireworks from '../components/Fireworks';
import FloatingPetals from '../components/FloatingPetals';
import { fireGoldenShower, fireGrandSalvo } from '../utils/confetti';

export default function Finale() {
  const navigate = useNavigate();
  const { resetExperience, reducedMotion } = useExperience();
  const fireworksRef = useRef(null);
  const timersRef = useRef([]);
  const [stage, setStage] = useState(reducedMotion ? 5 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setStage(5);
      return undefined;
    }

    timersRef.current = [
      window.setTimeout(() => setStage(1), 650),   // Tiny golden light & ONE LAST THING...
      window.setTimeout(() => setStage(2), 2050),  // Glowing golden heart & PRABISHA
      window.setTimeout(() => setStage(3), 3600),  // May your 2027...
      window.setTimeout(() => setStage(4), 5000),  // Triad
      window.setTimeout(() => {
        setStage(5);                               // Grand finale fireworks + massive title
        fireGoldenShower();
        fireGrandSalvo();
        fireworksRef.current?.launchSalvo(5);
      }, 6400),
    ];

    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [reducedMotion]);

  const handleSkipReveal = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    setStage(5);
    fireGoldenShower();
    fireGrandSalvo();
    fireworksRef.current?.launchSalvo(4);
  };

  const handleReplay = () => {
    resetExperience();
    navigate('/');
  };

  return (
    <PageTransition>
      <Fireworks ref={fireworksRef} active={stage >= 5} intensity="grand" />
      {stage >= 4 && <FloatingPetals count={18} />}

      <section className="page-section page-section--pure-dark" aria-label="The Grand Finale">
        <div
          className="ambient-orb ambient-orb--gold"
          style={{
            width: stage >= 5 ? 640 : 280,
            height: stage >= 5 ? 640 : 280,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: stage >= 5 ? 0.42 : stage >= 1 ? 0.22 : 0.08,
            transition: 'all 1.6s ease',
          }}
          aria-hidden="true"
        />

        <motion.div
          className="page-container"
          animate={stage >= 5 ? { scale: [1.03, 1] } : { scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Opening golden dot of light */}
          {stage < 2 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: stage >= 1 ? 1 : 0.3, opacity: 1 }}
              transition={{ duration: 1.0 }}
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: '#FFF7DF',
                boxShadow: '0 0 36px 14px rgba(255,226,163,0.65), 0 0 90px 28px rgba(214,180,119,0.28)',
                marginBottom: 28,
              }}
              aria-hidden="true"
            />
          )}

          {stage >= 1 && (
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              {siteConfig.finale.prelude}
            </motion.p>
          )}

          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div className="finale-heart-wrap" aria-hidden="true">
                <div className="finale-heart-halo" />
                <svg width="86" height="86" viewBox="0 0 64 64" fill="none" style={{ position: 'relative', zIndex: 1 }}>
                  <defs>
                    <linearGradient id="goldenHeartGrad" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFF5D9" />
                      <stop offset="40%" stopColor="#E6C382" />
                      <stop offset="76%" stopColor="#D6A065" />
                      <stop offset="100%" stopColor="#B76E79" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M32 56C32 56 8 41.2 8 22.8C8 15.2 14.1 9.5 21.3 9.5C25.8 9.5 29.7 11.8 32 15.3C34.3 11.8 38.2 9.5 42.7 9.5C49.9 9.5 56 15.2 56 22.8C56 41.2 32 56 32 56Z"
                    fill="url(#goldenHeartGrad)"
                    stroke="#FFF4DC"
                    strokeWidth="1.2"
                    strokeOpacity="0.65"
                  />
                </svg>
              </div>

              <h2 className="serif-title gold-text" style={{ fontSize: 'clamp(2rem, 5vw, 3.3rem)' }}>
                {siteConfig.finale.name}
              </h2>
            </motion.div>
          )}

          {stage >= 3 && (
            <motion.p
              className="subtitle-prose"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              style={{ marginTop: 14, fontSize: 'clamp(1.02rem, 2.2vw, 1.3rem)', color: 'rgba(255,244,226,0.92)' }}
            >
              {siteConfig.finale.line}
            </motion.p>
          )}

          {stage >= 4 && (
            <motion.div
              className="finale-triad"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              {siteConfig.finale.triad.map((phrase) => (
                <span key={phrase}>{phrase}</span>
              ))}
            </motion.div>
          )}

          {stage >= 5 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div className="ornament-divider" aria-hidden="true">
                <span />
                <i className="ornament-diamond" />
                <span />
              </div>

              <h1 className="finale-grand-title gold-shimmer-text">
                {siteConfig.finale.grandHeading}
              </h1>

              <div className="finale-signature">
                <span className="finale-signature__top">{siteConfig.finale.signatureTop}</span>
                <span className="finale-signature__name">{siteConfig.finale.signatureName}</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
                <button
                  type="button"
                  className="luxury-btn luxury-btn--solid"
                  onClick={handleReplay}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>{siteConfig.finale.replayCta}</span>
                </button>

                <button
                  type="button"
                  className="luxury-btn luxury-btn--ghost"
                  onClick={() => {
                    fireGoldenShower();
                    fireworksRef.current?.launchSalvo(4);
                  }}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>More Fireworks</span>
                </button>
              </div>
            </motion.div>
          )}

          {stage < 5 && (
            <motion.button
              type="button"
              className="luxury-btn luxury-btn--ghost luxury-btn--sm"
              onClick={handleSkipReveal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              transition={{ delay: 1.2 }}
              style={{ marginTop: 32 }}
            >
              <span>{siteConfig.finale.skipRevealCta}</span>
            </motion.button>
          )}
        </motion.div>
      </section>
    </PageTransition>
  );
}
