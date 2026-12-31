import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';

export default function ChapterNav({
  prevPath,
  nextPath,
  nextLabel = 'Continue',
  chapterIndex,
  solidNext = false,
}) {
  const { unlockStep } = useExperience();

  const handleNext = () => {
    if (typeof chapterIndex === 'number') {
      unlockStep(chapterIndex + 1);
    }
  };

  return (
    <div className="chapter-nav">
      {prevPath && (
        <Link to={prevPath} className="luxury-btn luxury-btn--ghost luxury-btn--sm">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back</span>
        </Link>
      )}

      {typeof chapterIndex === 'number' && (
        <span className="chapter-step-mobile">
          {String(chapterIndex + 1).padStart(2, '0')} / {String(siteConfig.chapters.length).padStart(2, '0')}
        </span>
      )}

      {nextPath && (
        <Link
          to={nextPath}
          onClick={handleNext}
          className={`luxury-btn luxury-btn--sm ${solidNext ? 'luxury-btn--solid' : ''}`}
        >
          <span>{nextLabel}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
