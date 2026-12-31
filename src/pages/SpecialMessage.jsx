import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, FastForward } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';
import PageTransition from '../components/PageTransition';
import Envelope from '../components/Envelope';
import FloatingPetals from '../components/FloatingPetals';
import ChapterNav from '../components/ChapterNav';
import { fireGoldBurst } from '../utils/confetti';

export default function SpecialMessage() {
  const { reducedMotion } = useExperience();
  const fullText = siteConfig.message.letterText;
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [typingKey, setTypingKey] = useState(0);
  const revealTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!showLetter) return undefined;
    if (reducedMotion) {
      setTypedCount(fullText.length);
      return undefined;
    }

    setTypedCount(0);
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedCount(index);
      if (index >= fullText.length) {
        window.clearInterval(interval);
      }
    }, 26);

    return () => window.clearInterval(interval);
  }, [showLetter, typingKey, fullText, reducedMotion]);

  const handleOpenEnvelope = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    fireGoldBurst({ origin: { x: 0.5, y: 0.48 }, particleCount: 42, spread: 68, startVelocity: 24 });
    revealTimerRef.current = window.setTimeout(() => {
      setShowLetter(true);
    }, 760);
  };

  const handleReplay = () => {
    setTypingKey((k) => k + 1);
  };

  const handleSkip = () => {
    setTypedCount(fullText.length);
  };

  const isComplete = typedCount >= fullText.length;

  return (
    <PageTransition>
      <FloatingPetals count={10} />

      <section className="page-section" aria-label="A Little Message For You">
        <div
          className="ambient-orb ambient-orb--rose"
          style={{ width: 420, height: 420, top: '18%', left: '12%', opacity: 0.25 }}
          aria-hidden="true"
        />
        <div
          className="ambient-orb ambient-orb--gold"
          style={{ width: 440, height: 440, bottom: '12%', right: '10%', opacity: 0.26 }}
          aria-hidden="true"
        />

        <div className="page-container page-container--narrow">
          <span className="eyebrow">{siteConfig.message.eyebrow}</span>
          <h1 className="display-title gold-shimmer-text" style={{ marginBottom: 8 }}>
            {siteConfig.message.heading}
          </h1>

          <div className="ornament-divider" aria-hidden="true">
            <span />
            <i className="ornament-diamond" />
            <span />
          </div>

          <AnimatePresence mode="wait">
            {!showLetter ? (
              <motion.div
                key="envelope-stage"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -18 }}
                transition={{ duration: 0.6 }}
                style={{ width: '100%' }}
              >
                <Envelope
                  open={envelopeOpen}
                  onOpen={handleOpenEnvelope}
                  label={siteConfig.message.envelopeLabel}
                  prompt={siteConfig.message.envelopePrompt}
                />
              </motion.div>
            ) : (
              <motion.article
                key="letter-stage"
                className="glass-card letter-card"
                initial={{ opacity: 0, y: 34, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Personal New Year letter to PRABISHA"
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: 18,
                  }}
                >
                  {siteConfig.message.salutation}
                </p>

                <div className="letter-body">
                  {fullText.slice(0, typedCount)}
                  {!isComplete && <span className="type-cursor" aria-hidden="true" />}
                </div>

                <div className="letter-signoff">
                  <motion.span
                    className="letter-signature"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isComplete ? 1 : 0.35 }}
                    transition={{ duration: 0.6 }}
                  >
                    {siteConfig.message.signOff}
                  </motion.span>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {!isComplete ? (
                      <button
                        type="button"
                        className="luxury-btn luxury-btn--ghost luxury-btn--sm"
                        onClick={handleSkip}
                      >
                        <FastForward size={13} aria-hidden="true" />
                        <span>{siteConfig.message.skipTyping}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="luxury-btn luxury-btn--ghost luxury-btn--sm"
                        onClick={handleReplay}
                      >
                        <RotateCcw size={13} aria-hidden="true" />
                        <span>{siteConfig.message.replayTyping}</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>

          <ChapterNav
            prevPath="/celebration"
            nextPath="/special"
            nextLabel={siteConfig.message.nextCta}
            chapterIndex={3}
          />
        </div>
      </section>
    </PageTransition>
  );
}
