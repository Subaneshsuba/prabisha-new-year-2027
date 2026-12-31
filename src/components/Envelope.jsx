import { Sparkles } from 'lucide-react';

/**
 * Interactive 3D Golden Wax-Sealed Envelope.
 */
export default function Envelope({ open, onOpen, label = 'For PRABISHA', prompt }) {
  return (
    <div className="envelope-wrapper">
      <button
        type="button"
        className={`envelope-btn ${open ? 'envelope-btn--open' : ''}`}
        onClick={onOpen}
        aria-label={open ? 'Golden envelope opened' : 'Tap to open golden envelope'}
        aria-expanded={open}
      >
        <div className="envelope-body" aria-hidden="true">
          <div className="envelope-inner-foil" />
        </div>

        <div className="envelope-preview-card" aria-hidden="true">
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.26em', textTransform: 'uppercase', color: '#8A6733', fontFamily: 'var(--font-display)', fontStyle: 'normal', marginBottom: 6 }}>
            New Year 2027
          </span>
          <span>{label}</span>
        </div>

        <div className="envelope-fold-left" aria-hidden="true" />
        <div className="envelope-fold-right" aria-hidden="true" />
        <div className="envelope-fold-bottom" aria-hidden="true" />
        <div className="envelope-flap" aria-hidden="true" />

        <div className="envelope-seal" aria-hidden="true">
          <Sparkles size={22} strokeWidth={1.8} />
        </div>

        <span className="envelope-label">{label}</span>
      </button>

      {!open && prompt && (
        <p className="gift-hint" style={{ marginTop: 22 }}>
          {prompt}
        </p>
      )}
    </div>
  );
}
