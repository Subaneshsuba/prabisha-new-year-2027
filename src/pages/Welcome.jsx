import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';
import GoldenStar from '../components/GoldenStar';
import GiftBox from '../components/GiftBox';
import PageTransition from '../components/PageTransition';
import { fireGoldBurst } from '../utils/confetti';

export default function Welcome() {
  const navigate = useNavigate();
  const { startMusic, setGiftOpened, unlockStep } = useExperience();
  const [opening, setOpening] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleUnwrap = async () => {
    if (opening) return;
    setOpening(true);
    setGiftOpened(true);
    unlockStep(1);
    await startMusic();
    fireGoldBurst({ origin: { x: 0.5, y: 0.58 }, particleCount: 95, spread: 92, startVelocity: 40 });
    window.setTimeout(() => {
      fireGoldBurst({ origin: { x: 0.5, y: 0.5 }, particleCount: 60, spread: 120, startVelocity: 28 });
    }, 260);
    timerRef.current = window.setTimeout(() => {
      navigate('/countdown');
    }, 1350);
  };

  return (
    <PageTransition>
      <section className="page-section page-section--pure-dark" aria-label="The Secret Invitation">
        <div
          className="ambient-orb ambient-orb--gold"
          style={{ width: 420, height: 420, top: '12%', left: '50%', transform: 'translateX(-50%)', opacity: opening ? 0.65 : 0.24, transition: 'opacity 0.8s ease' }}
          aria-hidden="true"
        />

        <div className="page-container page-container--narrow">
          <motion.div
            className="welcome-star-wrap"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          >
            <GoldenStar size={60} />
          </motion.div>

          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            {siteConfig.welcome.eyebrow}
          </motion.span>

          <motion.p
            className="welcome-prelude"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
          >
            {siteConfig.welcome.prelude}
          </motion.p>

          <motion.h1
            className="welcome-greeting gold-shimmer-text"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.75, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {siteConfig.welcome.greeting}
          </motion.h1>

          <motion.p
            className="welcome-subtitle"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            {siteConfig.welcome.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <GiftBox
              opened={opening}
              onOpen={handleUnwrap}
              ariaLabel="Unwrap your New Year 2027 surprise"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.38, duration: 0.7 }}
          >
            <button
              type="button"
              className="luxury-btn luxury-btn--solid"
              onClick={handleUnwrap}
              disabled={opening}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>{opening ? 'Opening Your Surprise...' : siteConfig.welcome.cta}</span>
            </button>

            <p className="gift-hint">{siteConfig.welcome.hint}</p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
