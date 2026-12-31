import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useExperience } from '../context/ExperienceContext';

/**
 * Floating glassmorphism audio controller.
 * Never autoplays before user interaction.
 */
export default function MusicPlayer() {
  const { isPlaying, isMuted, volume, togglePlay, toggleMute, setVolume, hasInteracted } =
    useExperience();

  return (
    <div className="music-player" role="region" aria-label="Background music controls">
      <button
        type="button"
        className="music-player__btn"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: 1 }} />}
      </button>

      <div className={`music-eq ${isPlaying && !isMuted ? 'music-eq--playing' : ''}`} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="music-player__meta">
        <span className="music-player__title">{siteConfig.audio.trackTitle}</span>
        <span className="music-player__status">
          {!hasInteracted
            ? 'Tap Play For Music'
            : isPlaying
              ? isMuted
                ? 'Muted'
                : 'Now Playing'
              : 'Paused'}
        </span>
      </div>

      <button
        type="button"
        className="music-player__btn"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        style={{ width: 30, height: 30 }}
      >
        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.02"
        value={isMuted ? 0 : volume}
        onChange={(e) => setVolume(e.target.value)}
        className="music-slider"
        aria-label="Music volume"
      />
    </div>
  );
}
