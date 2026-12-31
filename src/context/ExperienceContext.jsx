import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { siteConfig } from '../config/siteConfig';
import { romanticAudio } from '../utils/romanticAudio';

const ExperienceContext = createContext(null);
const UNLOCKED_KEY = 'prabisha_2027_unlocked_step';

function readInitialUnlockedStep() {
  try {
    const raw = window.sessionStorage.getItem(UNLOCKED_KEY);
    const parsed = Number.parseInt(raw, 10);
    if (Number.isInteger(parsed) && parsed >= 0) {
      return Math.min(parsed, siteConfig.chapters.length - 1);
    }
  } catch {
    // ignore storage errors
  }
  return 0;
}

export function ExperienceProvider({ children }) {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(siteConfig.audio.defaultVolume);
  const [giftOpened, setGiftOpened] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [unlockedStep, setUnlockedStep] = useState(readInitialUnlockedStep);

  useEffect(() => {
    romanticAudio.configure(siteConfig.audio.customTrackUrl, siteConfig.audio.defaultVolume);

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);

  const startMusic = useCallback(async () => {
    setHasInteracted(true);
    const started = await romanticAudio.play();
    setIsPlaying(Boolean(started));
  }, []);

  const togglePlay = useCallback(async () => {
    setHasInteracted(true);
    if (isPlaying) {
      romanticAudio.pause();
      setIsPlaying(false);
    } else {
      const started = await romanticAudio.play();
      setIsPlaying(Boolean(started));
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      romanticAudio.setMuted(next);
      return next;
    });
  }, []);

  const setVolume = useCallback((val) => {
    const next = Math.min(1, Math.max(0, Number(val)));
    setVolumeState(next);
    romanticAudio.setVolume(next);
    if (next > 0 && isMuted) {
      setIsMuted(false);
      romanticAudio.setMuted(false);
    }
  }, [isMuted]);

  const unlockStep = useCallback((stepIndex) => {
    const maxIndex = siteConfig.chapters.length - 1;
    setUnlockedStep((prev) => {
      if (stepIndex > prev + 1) return prev;
      const next = Math.min(Math.max(prev, stepIndex), maxIndex);
      try {
        window.sessionStorage.setItem(UNLOCKED_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const resetExperience = useCallback(() => {
    setGiftOpened(false);
    setIsNavOpen(false);
    setUnlockedStep(0);
    try {
      window.sessionStorage.removeItem(UNLOCKED_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        hasInteracted,
        isPlaying,
        isMuted,
        volume,
        giftOpened,
        setGiftOpened,
        isNavOpen,
        setIsNavOpen,
        reducedMotion,
        unlockedStep,
        unlockStep,
        startMusic,
        togglePlay,
        toggleMute,
        setVolume,
        resetExperience,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
