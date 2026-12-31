import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';
import PageTransition from '../components/PageTransition';
import GoldenStar from '../components/GoldenStar';
import ChapterNav from '../components/ChapterNav';

export default function PromisePage() {
  const { reducedMotion } = useExperience();

  const heartParticles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, idx) => ({
        id: idx,
        left: `${12 + idx * 8.2}%`,
        bottom: `${6 + (idx % 3) * 8}%`,
        hx: `${(idx % 2 === 0 ? 1 : -1) * (14 + (idx % 4) * 8)}px`,
        dur: `${4.6 + (idx % 4) * 1.1}s`,
        delay: `${idx * 0.65}s`,
        size: 11 + (idx % 3) * 4,
      })),
    [],
  );

  return (
    <PageTransition>
      <section className="page-section page-section--pure-dark" aria-label="A Special Promise For 2027">
        <div
          className="ambient-orb ambient-orb--gold"
          style={{ width: 460, height: 460, top: '16%', left: '50%', transform: 'translateX(-50%)', opacity: 0.28 }}
          aria-hidden="true"
        />
        <div
          className="ambient-orb ambient-orb--rose"
          style={{ width: 380, height: 380, bottom: '18%', left: '50%', transform: 'translateX(-50%)', opacity: 0.22 }}
          aria-hidden="true"
        />

        <div className="page-container page-container--narrow" style={{ position: 'relative' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', marginBottom: 24 }}
          >
            <GoldenStar size={68} />
          </motion.div>

          <span className="eyebrow">{siteConfig.promise.eyebrow}</span>

          <motion.h1
            className="display-title gold-shimmer-text"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.85 }}
          >
            {siteConfig.promise.heading}
          </motion.h1>

          <motion.div
            className="glass-card promise-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', overflow: 'hidden' }}
          >
            {!reducedMotion && (
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} aria-hidden="true">
                {heartParticles.map((hp) => (
                  <span
                    key={hp.id}
                    className="heart-particle-dot"
                    style={{
                      left: hp.left,
                      bottom: hp.bottom,
                      '--hx': hp.hx,
                      '--hd': hp.dur,
                      '--hdelay': hp.delay,
                    }}
                  >
                    <Heart size={hp.size} fill="rgba(244,200,213,0.45)" stroke="rgba(255,226,163,0.55)" strokeWidth={1.2} />
                  </span>
                ))}
              </div>
            )}

            <div className="promise-copy" style={{ position: 'relative', zIndex: 2 }}>
              {siteConfig.promise.paragraphs.map((line, idx) => (
                <motion.p
                  key={idx}
                  className={idx === siteConfig.promise.paragraphs.length - 1 ? 'promise-highlight' : ''}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + idx * 0.22, duration: 0.75 }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <div className="ornament-divider" aria-hidden="true" style={{ marginTop: 28, marginBottom: 14 }}>
              <span />
              <i className="ornament-diamond" />
              <span />
            </div>

            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.68rem',
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                position: 'relative',
                zIndex: 2,
              }}
            >
              {siteConfig.promise.footerTag}
            </p>
          </motion.div>

          <ChapterNav
            prevPath="/wishes"
            nextPath="/finale"
            nextLabel={siteConfig.promise.nextCta}
            chapterIndex={6}
            solidNext
          />
        </div>
      </section>
    </PageTransition>
  );
}
