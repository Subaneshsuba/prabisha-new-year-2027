import { motion } from 'framer-motion';
import { Heart, Sparkles, Flower2, Star, Gem } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import PageTransition from '../components/PageTransition';
import FloatingPetals from '../components/FloatingPetals';
import ChapterNav from '../components/ChapterNav';

const ICON_MAP = {
  Heart,
  Sparkles,
  Flower2,
  Star,
  Gem,
};

export default function SpecialThings() {
  return (
    <PageTransition>
      <FloatingPetals count={10} />

      <section className="page-section" aria-label="Things That Make You Special">
        <div
          className="ambient-orb ambient-orb--gold"
          style={{ width: 460, height: 460, top: '12%', right: '8%', opacity: 0.24 }}
          aria-hidden="true"
        />
        <div
          className="ambient-orb ambient-orb--rose"
          style={{ width: 420, height: 420, bottom: '12%', left: '8%', opacity: 0.26 }}
          aria-hidden="true"
        />

        <div className="page-container">
          <span className="eyebrow">{siteConfig.specialThings.eyebrow}</span>
          <h1 className="display-title gold-shimmer-text" style={{ marginBottom: 14 }}>
            {siteConfig.specialThings.heading}
          </h1>
          <p className="subtitle-prose">{siteConfig.specialThings.subtitle}</p>

          <div className="special-grid">
            {siteConfig.specialThings.cards.map((card, idx) => {
              const Icon = ICON_MAP[card.icon] || Sparkles;
              return (
                <motion.article
                  key={card.id}
                  className="glass-card luxury-feature-card"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -6 }}
                  transition={{ delay: idx * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="feature-card-top">
                    <div className="feature-icon-wrap" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.6} />
                    </div>
                    <span className="feature-number">{card.number}</span>
                  </div>

                  <h2 className="feature-title">{card.title}</h2>
                  <p className="feature-desc">{card.description}</p>
                </motion.article>
              );
            })}
          </div>

          <ChapterNav
            prevPath="/message"
            nextPath="/wishes"
            nextLabel={siteConfig.specialThings.nextCta}
            chapterIndex={4}
          />
        </div>
      </section>
    </PageTransition>
  );
}
