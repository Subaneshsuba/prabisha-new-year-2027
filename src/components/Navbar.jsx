import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Volume2, VolumeX, X, Sparkles, Lock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';

export default function Navbar() {
  const location = useLocation();
  const { isNavOpen, setIsNavOpen, isMuted, toggleMute, isPlaying, unlockedStep } = useExperience();

  const currentIdx = Math.max(
    0,
    siteConfig.chapters.findIndex((c) => c.path === location.pathname),
  );
  const currentChapter = siteConfig.chapters[currentIdx] || siteConfig.chapters[0];

  return (
    <>
      <header className="navbar">
        <Link to="/" className="navbar__brand" aria-label="Go to secret invitation">
          <Sparkles size={15} color="#FFE2A3" aria-hidden="true" />
          <span>{siteConfig.brand.monogram}</span>
          <span className="navbar__dot" aria-hidden="true" />
        </Link>

        <div className="navbar__chapter-pill" aria-live="polite">
          <span style={{ color: 'var(--gold)' }}>{currentChapter.numeral}</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>{currentChapter.shortTitle}</span>
        </div>

        <div className="navbar__actions">
          {isPlaying && (
            <button
              type="button"
              className="icon-btn"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            >
              {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
          )}

          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsNavOpen(true)}
            aria-label="Open chapter navigation menu"
            aria-expanded={isNavOpen}
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isNavOpen && (
          <>
            <motion.div
              className="nav-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsNavOpen(false)}
              aria-hidden="true"
            />

            <motion.nav
              className="nav-drawer"
              aria-label="Experience chapters"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div className="nav-drawer__header">
                  <span className="nav-drawer__title">Chapters · {siteConfig.brand.year}</span>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setIsNavOpen(false)}
                    aria-label="Close navigation menu"
                  >
                    <X size={18} />
                  </button>
                </div>

                <ul className="nav-drawer__list">
                  {siteConfig.chapters.map((chapter, idx) => {
                    const active = location.pathname === chapter.path;
                    const locked = idx > unlockedStep;
                    return (
                      <li key={chapter.path}>
                        {locked ? (
                          <div
                            className="nav-drawer__link nav-drawer__link--locked"
                            aria-disabled="true"
                            title="Complete previous chapters first"
                          >
                            <span className="nav-drawer__numeral">{chapter.numeral}</span>
                            <span className="nav-drawer__name">{chapter.shortTitle}</span>
                            <Lock size={14} className="nav-drawer__lock" aria-hidden="true" />
                          </div>
                        ) : (
                          <Link
                            to={chapter.path}
                            onClick={() => setIsNavOpen(false)}
                            className={`nav-drawer__link ${active ? 'nav-drawer__link--active' : ''}`}
                            aria-current={active ? 'page' : undefined}
                          >
                            <span className="nav-drawer__numeral">{chapter.numeral}</span>
                            <span className="nav-drawer__name">{chapter.shortTitle}</span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="nav-drawer__footer">
                <p>Dedicated to {siteConfig.brand.recipientDisplay}</p>
                <p style={{ marginTop: 4, fontSize: '0.8rem', color: 'var(--gold)' }}>
                  {siteConfig.brand.signature}
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
