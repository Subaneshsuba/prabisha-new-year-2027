import { motion } from 'framer-motion';
import { Sun, Crown, ShieldCheck, Sparkles, Camera, Smile } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import PageTransition from '../components/PageTransition';
import ChapterNav from '../components/ChapterNav';

const WISH_ICONS = {
  Sun,
  Crown,
  ShieldCheck,
  Sparkles,
  Camera,
  Smile,
};

export default function Wishes() {
  return (
    <PageTransition>
      <section className="page-section" aria-label="My 2027 Wishes For You">
        <div
          className="ambient-orb ambient-orb--gold"
          style={{ width: 520, height: 520, top: '16%', left: '50%', transform: 'translateX(-50%)', opacity: 0.24 }}
          aria-hidden="true"
        />

        <div className="page-container">
          <span className="eyebrow">{siteConfig.wishes.eyebrow}</span>
          <h1 className="display-title gold-shimmer-text" style={{ marginBottom: 14 }}>
            {siteConfig.wishes.heading}
          </h1>
          <p className="subtitle-prose">{siteConfig.wishes.subtitle}</p>

          <div className="wishes-grid">
            {siteConfig.wishes.items.map((wish, idx) => {
              const Icon = WISH_ICONS[wish.icon] || Sparkles;
              return (
                <motion.article
                  key={wish.id}
                  className="glass-card wish-card"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -6 }}
                  transition={{ delay: idx * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="feature-number">{wish.number}</span>
                  <div className="feature-icon-wrap" style={{ width: 56, height: 56, borderRadius: '50%' }} aria-hidden="true">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>
                  <h2 className="wish-title">{wish.title}</h2>
                  <p className="wish-text">{wish.text}</p>
                </motion.article>
              );
            })}
          </div>

          <ChapterNav
            prevPath="/special"
            nextPath="/promise"
            nextLabel={siteConfig.wishes.nextCta}
            chapterIndex={5}
          />
        </div>
      </section>
    </PageTransition>
  );
}
