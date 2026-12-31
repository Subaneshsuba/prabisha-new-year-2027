import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';

export default function ProgressIndicator() {
  const location = useLocation();
  const { unlockedStep } = useExperience();
  const currentIdx = Math.max(
    0,
    siteConfig.chapters.findIndex((c) => c.path === location.pathname),
  );
  const progressPercent = ((currentIdx + 1) / siteConfig.chapters.length) * 100;

  return (
    <>
      <div
        className="progress-top-line"
        style={{ width: `${progressPercent}%` }}
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={siteConfig.chapters.length}
        aria-valuenow={currentIdx + 1}
        aria-label={`Chapter ${currentIdx + 1} of ${siteConfig.chapters.length}`}
      />

      <aside className="progress-rail" aria-label="Chapter progress">
        {siteConfig.chapters.map((chapter, idx) => {
          const isActive = idx === currentIdx;
          const isPassed = idx < currentIdx;
          const isLocked = idx > unlockedStep;

          if (isLocked) {
            return (
              <span
                key={chapter.path}
                className="progress-dot progress-dot--locked"
                aria-label={`Chapter ${chapter.numeral}: locked`}
                aria-disabled="true"
              >
                <span className="progress-dot__tooltip">
                  {chapter.numeral} · Locked
                </span>
              </span>
            );
          }

          return (
            <Link
              key={chapter.path}
              to={chapter.path}
              className={`progress-dot ${isActive ? 'progress-dot--active' : ''} ${isPassed ? 'progress-dot--passed' : ''}`}
              aria-label={`Go to Chapter ${chapter.numeral}: ${chapter.shortTitle}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="progress-dot__tooltip">
                {chapter.numeral} · {chapter.label}
              </span>
            </Link>
          );
        })}
      </aside>
    </>
  );
}
